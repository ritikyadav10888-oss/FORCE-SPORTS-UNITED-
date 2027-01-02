import { NextResponse } from "next/server";
import { isMailConfigured, sendSiteEmail } from "@/lib/mail";
import { brandedEnquiryEmail } from "@/lib/email-template";
import { guardForm } from "@/lib/form-guard";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const { name, company, email, phone, eventType, budget, message } = body;

  const blocked = await guardForm(req, "contact", {
    turnstileToken: body.turnstileToken,
    honeypot: body.company_website,
    fields: [name, company, email, phone, eventType, budget, message],
  });
  if (blocked) return blocked;

  if (!(await isMailConfigured())) {
    return NextResponse.json({ error: "Email service is not configured." }, { status: 500 });
  }

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  try {
    await sendSiteEmail({
      replyTo: email,
      subject: `New contact enquiry from ${name}`,
      fields: {
        Name: name,
        Company: company || "-",
        Email: email,
        Phone: phone || "-",
        "Event type": eventType || "-",
        Budget: budget || "-",
        Message: message,
      },
      html: brandedEnquiryEmail({
        badge: "Website contact",
        title: "New contact enquiry",
        intro: `${name} submitted the contact form on forcesportsunited.com.`,
        fields: [
          { label: "Name", value: name },
          { label: "Company", value: company },
          { label: "Email", value: email, href: `mailto:${email}` },
          { label: "Phone", value: phone, href: phone ? `tel:${String(phone).replace(/\s+/g, "")}` : undefined },
          { label: "Event type", value: eventType },
          { label: "Budget", value: budget },
        ],
        messageTitle: "Message",
        message,
        replyEmail: email,
        replyPhone: phone,
      }),
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form email error:", error);
    return NextResponse.json({ error: "Failed to send message." }, { status: 500 });
  }
}
