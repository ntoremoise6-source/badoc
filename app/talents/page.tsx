"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  EyeOff,
  FileCheck2,
  Globe2,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Badge } from "@/components/ui/badge";

const GLASS_LIGHT =
  "border border-slate-200/80 bg-white/75 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_10px_30px_-15px_rgba(11,37,69,0.12)] dark:border-white/10 dark:bg-slate-900/55 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_14px_34px_-16px_rgba(0,0,0,0.5)]";

const GLASS_DARK =
  "border border-white/12 bg-white/7 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_16px_40px_-18px_rgba(0,0,0,0.45)]";

function HeroFlowLines() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1440 420"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M-60 320 C 260 120, 620 420, 980 210 C 1220 70, 1360 120, 1500 60"
        stroke="url(#talentsHeroBlue)"
        strokeWidth="1.25"
        strokeOpacity="0.4"
      />
      <path
        d="M-40 110 C 310 340, 740 40, 1120 260 C 1290 355, 1390 290, 1500 220"
        stroke="url(#talentsHeroGold)"
        strokeWidth="1"
        strokeOpacity="0.32"
      />
      <circle cx="980" cy="210" r="3.5" fill="#EAB308" fillOpacity="0.7" />
      <circle cx="1120" cy="260" r="3" fill="#38BDF8" fillOpacity="0.7" />
      <circle cx="310" cy="212" r="2.5" fill="#C8102E" fillOpacity="0.65" />
      <defs>
        <linearGradient id="talentsHeroBlue" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0066CC" stopOpacity="0.1" />
          <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#0066CC" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="talentsHeroGold" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EAB308" stopOpacity="0.08" />
          <stop offset="50%" stopColor="#EAB308" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#C8102E" stopOpacity="0.45" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function LightFlowLines() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1440 600"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M-80 180 C 260 60, 560 320, 920 150 C 1180 30, 1340 160, 1520 90"
        stroke="#0066CC"
        strokeWidth="1.25"
        strokeOpacity="0.16"
      />
      <path
        d="M-60 440 C 320 260, 680 540, 1080 360 C 1280 270, 1400 350, 1520 310"
        stroke="#EAB308"
        strokeWidth="1.1"
        strokeOpacity="0.22"
      />
      <circle cx="920" cy="150" r="3" fill="#0066CC" fillOpacity="0.35" />
      <circle cx="1080" cy="360" r="3" fill="#EAB308" fillOpacity="0.45" />
      <circle cx="320" cy="368" r="2.5" fill="#C8102E" fillOpacity="0.3" />
    </svg>
  );
}

export default function TalentsPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const benefits = isEn
    ? [
        {
          icon: FileCheck2,
          iconClass: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/30",
          glowClass: "bg-[#0066CC]/15",
          title: "Structured ESCO Profile",
          description:
            "Organize your experience, degrees, and language levels (CEFR) in an internationally recognized format.",
        },
        {
          icon: EyeOff,
          iconClass: "bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/30",
          glowClass: "bg-[#C8102E]/15",
          title: "Anonymized by Default",
          description:
            "Keep full control over your visibility: share an anonymous reference with recruiters until you choose to reply.",
        },
        {
          icon: Award,
          iconClass: "bg-[#EAB308] text-slate-950 shadow-md shadow-[#EAB308]/30",
          glowClass: "bg-[#EAB308]/18",
          title: "Private Document Verification",
          description:
            "Upload your CV or diplomas securely in a private space to earn the verified badge on your profile.",
        },
        {
          icon: Globe2,
          iconClass: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/30",
          glowClass: "bg-[#0066CC]/15",
          title: "Direct Opportunities",
          description:
            "Receive messages from verified companies, NGOs, and institutions directly by email and in your member inbox.",
        },
      ]
    : [
        {
          icon: FileCheck2,
          iconClass: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/30",
          glowClass: "bg-[#0066CC]/15",
          title: "Profil structuré selon ESCO",
          description:
            "Valorisez vos expériences, diplômes et niveaux de langues (CECR) dans un format reconnu à l'international.",
        },
        {
          icon: EyeOff,
          iconClass: "bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/30",
          glowClass: "bg-[#C8102E]/15",
          title: "Anonymat protégé par défaut",
          description:
            "Gardez le contrôle total sur votre visibilité : apparaissez sous référence anonyme jusqu'à ce que vous décidiez de répondre.",
        },
        {
          icon: Award,
          iconClass: "bg-[#EAB308] text-slate-950 shadow-md shadow-[#EAB308]/30",
          glowClass: "bg-[#EAB308]/18",
          title: "Vérification documentaire privée",
          description:
            "Déposez votre CV ou vos attestations dans un coffre-fort privé pour obtenir le badge Profil vérifié.",
        },
        {
          icon: Globe2,
          iconClass: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/30",
          glowClass: "bg-[#0066CC]/15",
          title: "Opportunités ciblées",
          description:
            "Recevez les propositions des entreprises, ONG et institutions directement par e-mail et dans votre espace membre.",
        },
      ];

  return (
    <main className="overflow-x-clip bg-background">
      {/* En-tête atmosphérique #0B2545 */}
      <section className="relative overflow-hidden bg-[#0B2545] text-white">
        <div className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-[#0066CC]/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#C8102E]/22 blur-3xl" />
        <div className="pointer-events-none absolute top-1/3 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#EAB308]/12 blur-3xl" />
        <HeroFlowLines />

        <div className="relative mx-auto max-w-5xl space-y-5 px-4 py-16 sm:px-6 sm:py-20">
          <Badge className="rounded-full bg-[#0066CC] px-3.5 py-1 text-xs font-semibold tracking-wide text-white uppercase shadow-md shadow-[#0066CC]/30">
            {isEn ? "Talent Space" : "Espace Talents"}
          </Badge>
          <h1 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {isEn
              ? "Showcase your expertise with BADOC"
              : "Valorisez votre expertise avec BADOC"}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-blue-100/85">
            {isEn
              ? "Free for Congolese diaspora professionals. Build your skills passport, stay in control of your privacy, and connect with high-impact projects."
              : "Gratuit pour les professionnels de la diaspora congolaise. Créez votre passeport de compétences, maîtrisez votre confidentialité et accédez à des projets à fort impact."}
          </p>

          <div className="flex flex-wrap gap-3.5 pt-2">
            <Link
              href="/connexion"
              className="group inline-flex h-11 items-center justify-center rounded-xl bg-[#0066CC] px-6 text-sm font-semibold text-white shadow-lg shadow-[#0066CC]/35 transition-all hover:bg-[#0052A3]"
            >
              {isEn ? "Create my CV" : "Créer mon CV"}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/comment-ca-marche"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-white/25 bg-white/8 px-6 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/16"
            >
              {isEn ? "How it works" : "Comment ça marche"}
            </Link>
          </div>
        </div>
      </section>

      {/* Ligne tricolore BADOC */}
      <div className="grid h-1 w-full grid-cols-3">
        <div className="bg-[#0066CC]" />
        <div className="bg-[#EAB308]" />
        <div className="bg-[#C8102E]" />
      </div>

      {/* Avantages liquid mirror + lignes fluides */}
      <section className="relative overflow-hidden bg-slate-50 py-16 dark:bg-slate-950/90 sm:py-20">
        <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#0066CC]/10 blur-3xl dark:bg-[#0066CC]/16" />
        <div className="pointer-events-none absolute right-1/4 bottom-0 h-72 w-72 rounded-full bg-[#EAB308]/10 blur-3xl dark:bg-[#EAB308]/12" />
        <LightFlowLines />

        <div className="relative mx-auto max-w-5xl space-y-10 px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2">
            {benefits.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${GLASS_LIGHT}`}
                >
                  <div
                    className={`pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full blur-2xl transition-opacity duration-300 group-hover:opacity-100 ${item.glowClass}`}
                  />
                  <div className="relative flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.iconClass}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-2">
                      <h2 className="text-base font-bold text-foreground">
                        {item.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bandeau de réassurance bleu profond liquid mirror */}
          <div className="relative overflow-hidden rounded-3xl bg-[#0B2545] p-6 text-white shadow-2xl sm:p-8">
            <div className="pointer-events-none absolute -top-16 -left-12 h-56 w-56 rounded-full bg-[#0066CC]/35 blur-3xl" />
            <div className="pointer-events-none absolute -right-12 -bottom-16 h-56 w-56 rounded-full bg-[#EAB308]/20 blur-3xl" />
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 1000 180"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M-40 150 C 260 20, 620 200, 1040 40"
                stroke="#EAB308"
                strokeWidth="1.2"
                strokeOpacity="0.28"
              />
            </svg>

            <div className="relative flex flex-wrap items-center justify-between gap-6">
              <div className={`flex items-center gap-4 rounded-2xl p-4 ${GLASS_DARK}`}>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAB308] text-slate-950 shadow-md shadow-[#EAB308]/30">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div className="text-sm">
                  <p className="text-base font-bold text-white">
                    {isEn
                      ? "100% free for talents"
                      : "100 % gratuit pour les talents"}
                  </p>
                  <p className="text-blue-100/85">
                    {isEn
                      ? "Your contact details are never exposed without your consent."
                      : "Vos coordonnées personnelles ne sont jamais exposées sans votre accord."}
                  </p>
                </div>
              </div>
              <Link
                href="/mon-cv"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-[#EAB308] px-6 text-sm font-bold text-slate-950 shadow-lg shadow-[#EAB308]/25 transition-colors hover:bg-amber-400"
              >
                <CheckCircle2 className="mr-2 h-4 w-4" />
                {isEn ? "Access my space" : "Accéder à mon espace"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
