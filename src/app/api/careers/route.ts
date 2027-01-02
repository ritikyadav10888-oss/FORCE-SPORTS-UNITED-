import { NextResponse } from "next/server";
import { isMailConfigured, sendSiteEmail } from "@/lib/mail";
import { brandedEnquiryEmail } from "@/lib/email-template";
import { guardForm } from "@/lib/form-guard";

const MAX_RESUME_SIZE = 5 * 1024 * 1024; // 5MB
// Room for the resume plus the text fields; anything bigger is refused before it is read.
const MAX_REQUEST_SIZE = MAX_RESUME_SIZE + 512 * 1024;

// Accepted resume formats. The file's first bytes must match its extension,
// so a renamed executable or script is refused whatever the browser says it is.
const RESUME_TYPES: Record<string, { contentType: string; magic: number[] }> = {
  pdf: { contentType: "application/pdf", magic: [0x25, 0x50, 0x44, 0x46, 0x2d] }, // %PDF-
  doc: { contentType: "application/msword", magic: [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1] },
  docx: {
    contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    magic: [0x50, 0x4b, 0x03, 0x04], // ZIP container
  },
};

function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

async function checkResume(resume: FormDataEntryValue | null) {
  if (!(resume instanceof File) || resume.size === 0) return { error: "Please attach your resume." };
  if (resume.size > MAX_RESUME_SIZE) return { error: "Resume must be under 5MB." };

  const ext = resume.name.split(".").pop()?.toLowerCase() ?? "";
  const type = RESUME_TYPES[ext];
  if (!type) return { error: "Resume must be a PDF, DOC or DOCX file." };

  const content = Buffer.from(await resume.arrayBuffer());
  if (!type.magic.every((byte, i) => content[i] === byte)) {
    return { error: "That file doesn't look like a real PDF or Word document." };
  }

  const base = resume.name
    .slice(0, -(ext.length + 1))
    .replace(/[^A-Za-z0-9 ._-]/g, "")
    .trim()
    .slice(0, 80) || "resume";
  return { attachment: { filename: `${base}.${ext}`, content, contentType: type.contentType } };
}

export async function POST(req: Request) {
  if (Number(req.headers.get("content-length") || 0) > MAX_REQUEST_SIZE) {
    return NextResponse.json({ error: "Resume must be under 5MB." }, { status: 413 });
  }

  const formData = await req.formData().catch(() => null);
  if (!formData) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const name = text(formData, "name");
  const email = text(formData, "email");
  const phone = text(formData, "phone");
  const role = text(formData, "role");
  const location = text(formData, "location");
  const experience = text(formData, "experience");
  const linkedin = text(formData, "linkedin");
  const portfolio = text(formData, "portfolio");
  const message = text(formData, "message");

  const blocked = await guardForm(req, "careers", {
    turnstileToken: formData.get("cf-turnstile-response"),
    honeypot: formData.get("company_website"),
    fields: [name, email, phone, role, location, experience, linkedin, portfolio, message],
  });
  if (blocked) return blocked;

  if (!(await isMailConfigured())) {
    return NextResponse.json({ error: "Email service is not configured." }, { status: 500 });
  }

  if (!name || !email || !role) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  const resume = await checkResume(formData.get("resume"));
  if ("error" in resume) {
    return NextResponse.json({ error: resume.error }, { status: 400 });
  }

  try {
    const attachments = [resume.attachment];

    await sendSiteEmail({
      replyTo: email,
      subject: `New job application: ${role} — ${name}`,
      fields: {
        Name: name,
        Email: email,
        Phone: phone || "-",
        Role: role,
        Location: location || "-",
        Experience: experience || "-",
        LinkedIn: linkedin || "-",
        Portfolio: portfolio || "-",
        Resume: attachments ? attachments[0].filename : "Not attached",
        Message: message || "-",
      },
      html: brandedEnquiryEmail({
        badge: "Careers",
        title: "New job application",
        intro: `${name} applied for ${role} through forcesportsunited.com.${attachments ? " A resume is attached." : ""}`,
        fields: [
          { label: "Name", value: name },
          { label: "Email", value: email, href: `mailto:${email}` },
          { label: "Phone", value: phone, href: phone ? `tel:${String(phone).replace(/\s+/g, "")}` : undefined },
          { label: "Role", value: role },
          { label: "Location", value: location },
          { label: "Experience", value: experience },
          { label: "LinkedIn", value: linkedin, href: linkedin || undefined },
          { label: "Portfolio", value: portfolio, href: portfolio || undefined },
          { label: "Resume", value: attachments ? attachments[0].filename : "Not attached" },
        ],
        messageTitle: "Cover letter",
        message,
        replyEmail: email,
        replyPhone: phone,
      }),
      attachments,
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Careers form email error:", error);
    return NextResponse.json({ error: "Failed to submit application." }, { status: 500 });
  }
}
