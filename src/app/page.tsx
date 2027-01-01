import Link from "next/link";

import {
  ArrowRight,
  Trophy,
  Users,
  Calendar,
  Zap,
  ClipboardCheck,
  Monitor,
  Settings,
  Crown,
  Shield,
  Star,
  CheckCircle,
  Video,
  Layers,
  Link as LinkIcon,
  Network,
  Handshake,
  Medal,
  Sparkles,
  Briefcase,
  Landmark
} from "lucide-react";
import Layout from "@/components/Layout";
import FeaturedEventCard from "@/components/FeaturedEventCard";
import heroBg from "@/assets/hero-bg.jpg";
import { YPL_S7_ALBUM_NAME, YPL_S7_CAROUSEL_FILES, YPL_S7_R2_FOLDER } from "@/data/ypl-season-7";
import { RAPL_ALBUM_NAME, RAPL_CAROUSEL_FILES, RAPL_R2_FOLDER } from "@/data/rapl";
import { LPL_S10_ALBUM_NAME, LPL_S10_CAROUSEL_FILES, LPL_S10_R2_FOLDER } from "@/data/lpl-season-10";
import { APL_ALBUM_NAME, APL_CAROUSEL_FILES, APL_R2_FOLDER } from "@/data/apl";

const stats = [
  { icon: Users, value: "2500+", label: "Participants" },
  { icon: Trophy, value: "31+", label: "Leagues" },
  { icon: Calendar, value: "2750+", label: "Games" },
  { icon: Zap, value: "8+", label: "Sports" },
];

const pillars = [
  { icon: ClipboardCheck, title: "League Management", desc: "End-to-end execution of sports leagues." },
  { icon: Monitor, title: "Live Production", desc: "Broadcast-quality streaming & commentary." },
  { icon: Settings, title: "Operations", desc: "Flawless on-ground tournament operations." },
  { icon: Crown, title: "Premium Experience", desc: "Corporate & community events that stand out." },
];
const features = [
  { icon: Layers, title: "EXECUTION AT SCALE", desc: "Delivering leagues with precision and consistency across multiple seasons." },
  { icon: LinkIcon, title: "SINGLE-POINT CONTROL", desc: "One team managing every moving part — no chasing multiple vendors." },
  { icon: Network, title: "STRUCTURED SYSTEMS", desc: "Defined formats, scheduling templates, and operational workflows." },
  { icon: Handshake, title: "VENDOR ECOSYSTEM", desc: "Reliable, tested partners across grounds, kits, trophies, and streaming." },
  { icon: Medal, title: "PROVEN EXPERIENCE", desc: "Built on real, repeatable execution across 31+ delivered seasons." },
  { icon: Sparkles, title: "PROFESSIONAL FEEL", desc: "Every league looks and operates like a professional sporting event." },
];
const verticals = [
  {
    icon: Users,
    title: "COMMUNITY",
    tags: "SCHOOLS · SOCIETIES · ACADEMIES",
    desc: "Leagues that bring neighbourhoods, schools, and residential communities together around the game.",
  },
  {
    icon: Briefcase,
    title: "CORPORATE",
    tags: "COMPANIES · TEAMS · BRANDS",
    desc: "Employee engagement and brand-led tournaments that build culture, morale, and visibility for organisations.",
  },
  {
    icon: Landmark,
    title: "GOVERNMENT",
    tags: "CIVIC · PUBLIC · INSTITUTIONAL",
    desc: "Large-scale public and institutional sporting events delivered with compliance, structure, and reliable execution.",
  },
];

const featuredEvents = [
  {
    albumName: YPL_S7_ALBUM_NAME,
    r2Folder: YPL_S7_R2_FOLDER,
    r2Files: YPL_S7_CAROUSEL_FILES,
    title: "YPL - SEASON 7",
    titleColor: "text-foreground",
    category: "YOGI NAGAR PREMIER LEAGUE",
    stats: [{ value: "7", label: "Season" }, { value: "19", label: "Teams" }, { value: "200+", label: "Players" }],
    desc: "Season 7 of the Yogi Nagar Premier League, run with the Yogi Nagar Youth Foundation: 19 teams and 200+ players.",
  },
  {
    albumName: RAPL_ALBUM_NAME,
    r2Folder: RAPL_R2_FOLDER,
    r2Files: RAPL_CAROUSEL_FILES,
    title: "RAPL - SEASON 4",
    titleColor: "text-foreground",
    category: "RA RESIDENCES PREMIER LEAGUE",
    stats: [{ value: "4", label: "Season" }, { value: "2026", label: "Year" }],
    desc: "Season 4 of the RA Residences Premier League, played across multiple match days.",
  },
  {
    albumName: LPL_S10_ALBUM_NAME,
    r2Folder: LPL_S10_R2_FOLDER,
    r2Files: LPL_S10_CAROUSEL_FILES,
    title: "LPL - SEASON 10",
    titleColor: "text-foreground",
    category: "LOKHANDWALA PREMIER LEAGUE",
    stats: [{ value: "10", label: "Season" }, { value: "50", label: "Teams" }, { value: "1000+", label: "Participants" }],
    desc: "The 10th season of the Lokhandwala Premier League, with 50 teams and 1,000+ participants across men's, women's, kids' and legends (40+) divisions.",
  },
  {
    albumName: APL_ALBUM_NAME,
    r2Folder: APL_R2_FOLDER,
    r2Files: APL_CAROUSEL_FILES,
    title: "APL",
    titleColor: "text-foreground",
    category: "AURUS PREMIER LEAGUE",
    stats: [{ value: "2026", label: "Year" }, { value: "14", label: "Teams" }, { value: "180+", label: "Players" }],
    desc: "A 14-team cricket premier league bringing together 180+ players, from league matches to the trophy final.",
  },
];

const services = [
  { icon: Users, label: "Umpiring" },
  { icon: Monitor, label: "Live Streaming" },
  { icon: ClipboardCheck, label: "Scoring (CricHeroes)" },
  { icon: Star, label: "Branding & Decor" },
  { icon: Settings, label: "Equipment & Kits" },
  { icon: Calendar, label: "Scheduling" },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <img src={heroBg.src} alt="Sports stadium event" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-background/75" />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto animate-fade-in-up">
          <h1 className="font-heading text-[6.5vw] sm:text-4xl md:text-6xl lg:text-7xl font-bold leading-[0.95] mb-6 whitespace-nowrap">
            The Force <span className="text-gradient">Behind The Game</span>
          </h1>
          <p className="inline-flex font-heading tracking-wider capitalize text-lg md:text-xl max-w-2xl mx-auto mb-10 text-muted-foreground">
            From First Registration To Final Trophy</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link id="plan-events" href="/quote" className="inline-flex items-center justify-center gap-2 bg-gradient-brand px-8 py-4 rounded font-heading text-sm tracking-wider uppercase text-primary-foreground hover:opacity-90 transition-opacity">
              Plan Your Event <ArrowRight size={16} />
            </Link>
            <Link id="view-service" href="/services" className="inline-flex items-center justify-center gap-2 border border-border px-8 py-4 rounded font-heading text-sm tracking-wider uppercase text-foreground hover:bg-secondary transition-colors">
              View Services
            </Link>
          </div>
        </div>
      </section>

      {/* Social Proof Stats */}
      <section className="bg-gradient-brand py-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 px-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-heading text-2xl md:text-3xl font-bold text-primary-foreground">{stat.value}</div>
              <div className="text-primary-foreground/80 text-xs md:text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>


      {/* Our Sporting Spirit */}
      <section className="section-padding bg-secondary">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <p className="font-heading text-primary text-sm tracking-[0.3em] uppercase mb-3">Our Sporting Spirit</p>
            <h2 className="font-heading text-4xl md:text-6xl font-bold mb-6 uppercase">
              ONE PARTNER.<span className="text-gradient">EVERY DETAIL COVERED.</span>
            </h2>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              Force Sports United is a sports league management company focused on delivering structured, high-quality sporting experiences — from the first registration form to the final trophy presentation.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={f.title} className="bg-card border border-border rounded-lg p-6 hover:border-primary transition-colors animate-fade-in-up group" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="w-12 h-12 rounded border border-border flex items-center justify-center mb-6 bg-background group-hover:border-primary transition-colors">
                  <f.icon size={22} className="text-primary" />
                </div>
                <h3 className="font-heading text-lg font-bold mb-3 uppercase tracking-wide">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Verticals We Cater */}
      <section className="section-padding bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 max-w-3xl mx-auto text-center">
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-4">
              Verticals <span className="text-gradient">We Cater</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The same structured, professional delivery — tailored to the people, scale, and stakes of every arena we operate in.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10 lg:gap-14">
            {verticals.map((v, i) => (
              <div key={v.title} className="relative group flex flex-col">
                {/* Divider for desktop */}
                {i > 0 && (
                  <div className="hidden md:block absolute -left-5 lg:-left-7 top-0 bottom-0 w-[1px] bg-border/50" />
                )}

                <div className="w-14 h-14 rounded-xl border border-border flex items-center justify-center mb-6 bg-[#151515] text-primary group-hover:border-primary transition-colors">
                  <v.icon size={26} strokeWidth={1.5} />
                </div>

                <h3 className="font-heading text-2xl font-bold text-white mb-2 uppercase tracking-wider">{v.title}</h3>
                <p className="font-heading text-primary text-xs tracking-[0.2em] uppercase mb-5 min-h-[2rem]">
                  {v.tags}
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="section-padding bg-secondary">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4 uppercase">Our Featured <span className="text-gradient">Events</span></h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Highlights from our recent tournaments and leagues.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredEvents.map((event) => (
              <FeaturedEventCard key={event.title} event={event} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/events" className="inline-flex items-center gap-2 text-primary font-heading text-sm tracking-wider uppercase hover:opacity-80 transition-opacity">
              View All Events <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>




      {/* CTA Banner */}
      <section className="bg-gradient-brand section-padding text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
            Let's Build Your Next Tournament
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Whether it's a local box cricket match or a multi-city league — we make it happen.
          </p>
          <Link id="plan-events" href="/quote" className="inline-flex items-center gap-2 bg-background px-8 py-4 rounded font-heading text-sm tracking-wider uppercase text-foreground hover:bg-background/90 transition-colors">
            Get a Free Quote <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
