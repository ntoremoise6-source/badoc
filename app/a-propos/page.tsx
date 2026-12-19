"use client";

import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Globe2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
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
      viewBox="0 0 1440 400"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M-60 300 C 300 90, 680 390, 1080 170 C 1260 70, 1380 120, 1500 60"
        stroke="url(#aboutHeroLine)"
        strokeWidth="1.25"
        strokeOpacity="0.4"
      />
      <path
        d="M-40 120 C 340 320, 760 40, 1180 250 C 1320 320, 1410 270, 1500 210"
        stroke="#EAB308"
        strokeWidth="1"
        strokeOpacity="0.3"
      />
      <circle cx="1080" cy="170" r="3.5" fill="#EAB308" fillOpacity="0.72" />
      <circle cx="1180" cy="250" r="3" fill="#38BDF8" fillOpacity="0.7" />
      <defs>
        <linearGradient id="aboutHeroLine" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0066CC" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#C8102E" stopOpacity="0.55" />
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
      viewBox="0 0 1440 620"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M-80 200 C 260 60, 620 340, 980 160 C 1220 40, 1360 160, 1520 100"
        stroke="#0066CC"
        strokeWidth="1.25"
        strokeOpacity="0.15"
      />
      <path
        d="M-60 480 C 320 300, 700 560, 1100 380 C 1300 290, 1410 360, 1520 320"
        stroke="#EAB308"
        strokeWidth="1.1"
        strokeOpacity="0.2"
      />
      <circle cx="980" cy="160" r="3" fill="#0066CC" fillOpacity="0.35" />
      <circle cx="1100" cy="380" r="3" fill="#EAB308" fillOpacity="0.45" />
    </svg>
  );
}

function DarkFlowLines() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1440 420"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M-80 340 C 300 120, 700 390, 1100 180 C 1280 85, 1400 140, 1520 90"
        stroke="#EAB308"
        strokeWidth="1.2"
        strokeOpacity="0.28"
      />
      <path
        d="M-60 100 C 340 310, 760 40, 1180 240"
        stroke="#38BDF8"
        strokeWidth="1"
        strokeOpacity="0.24"
      />
      <circle cx="1100" cy="180" r="3.5" fill="#EAB308" fillOpacity="0.7" />
      <circle cx="340" cy="204" r="2.5" fill="#C8102E" fillOpacity="0.65" />
    </svg>
  );
}

export default function AProposPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const pillars = isEn
    ? [
        {
          icon: Users,
          iconClass: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/30",
          glowClass: "bg-[#0066CC]/14",
          title: "Valuing skills",
          description:
            "Showcasing the expertise and experience of Congolese professionals across the diaspora through structured, verifiable profiles.",
        },
        {
          icon: Globe2,
          iconClass: "bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/30",
          glowClass: "bg-[#C8102E]/14",
          title: "Bridging ecosystems",
          description:
            "Creating lasting collaboration and mobility opportunities between diaspora talent and organizations in the DRC and worldwide.",
        },
        {
          icon: ShieldCheck,
          iconClass: "bg-[#EAB308] text-slate-950 shadow-md shadow-[#EAB308]/30",
          glowClass: "bg-[#EAB308]/16",
          title: "Trust & confidentiality",
          description:
            "Protecting personal data by default with controlled visibility and a validation process for both profiles and recruiters.",
        },
      ]
    : [
        {
          icon: Users,
          iconClass: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/30",
          glowClass: "bg-[#0066CC]/14",
          title: "Valoriser les compétences",
          description:
            "Mettre en lumière l'expertise et les parcours des professionnels congolais de la diaspora grâce à des profils structurés et vérifiables.",
        },
        {
          icon: Globe2,
          iconClass: "bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/30",
          glowClass: "bg-[#C8102E]/14",
          title: "Créer des passerelles",
          description:
            "Favoriser des collaborations durables et la mobilité des compétences entre la diaspora, la RDC et l'international.",
        },
        {
          icon: ShieldCheck,
          iconClass: "bg-[#EAB308] text-slate-950 shadow-md shadow-[#EAB308]/30",
          glowClass: "bg-[#EAB308]/16",
          title: "Confiance & confidentialité",
          description:
            "Protéger les données personnelles par défaut avec une visibilité maîtrisée et une validation des profils comme des recruteurs.",
        },
      ];

  return (
    <main className="overflow-x-clip bg-background">
      {/* En-tête atmosphérique #0B2545 */}
      <section className="relative overflow-hidden bg-[#0B2545] text-white">
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#0066CC]/32 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#C8102E]/24 blur-3xl" />
        <HeroFlowLines />

        <div className="relative mx-auto max-w-5xl space-y-5 px-4 py-16 sm:px-6 sm:py-20">
          <Badge className="rounded-full bg-[#C8102E] px-3.5 py-1 text-xs font-semibold tracking-wide text-white uppercase shadow-md shadow-[#C8102E]/30">
            {isEn ? "About BADOC" : "À propos de BADOC"}
          </Badge>
          <h1 className="max-w-4xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {isEn
              ? "The synergy of skills serving the Congolese diaspora"
              : "La synergie des compétences au service de la diaspora congolaise"}
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-blue-100/85 sm:text-lg">
            {isEn
              ? "BADOC is a platform designed to highlight the skills and expertise of Congolese professionals in the diaspora and create concrete opportunities for inter-Congolese collaboration and sustainable development."
              : "BADOC est une plateforme conçue pour valoriser les compétences et l'expertise des Congolais issus de la diaspora, et créer des opportunités concrètes de collaboration et de développement durable."}
          </p>
        </div>
      </section>

      {/* Ligne tricolore BADOC */}
      <div className="grid h-1 w-full grid-cols-3">
        <div className="bg-[#0066CC]" />
        <div className="bg-[#EAB308]" />
        <div className="bg-[#C8102E]" />
      </div>

      {/* Mission, Vision & 3 Piliers liquid mirror */}
      <section className="relative overflow-hidden bg-slate-50 py-16 dark:bg-slate-950/90 sm:py-20">
        <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#0066CC]/8 blur-3xl dark:bg-[#0066CC]/14" />
        <LightFlowLines />

        <div className="relative mx-auto max-w-5xl space-y-10 px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className={`relative overflow-hidden rounded-2xl p-6 ${GLASS_LIGHT}`}>
              <div className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#0066CC]/12 blur-2xl" />
              <div className="relative space-y-4">
                <h2 className="flex items-center gap-3 text-lg font-bold text-foreground">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/30">
                    <Compass className="h-5 w-5" />
                  </div>
                  {isEn ? "Our Mission" : "Notre mission"}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {isEn
                    ? "Provide a reliable, modern HR hub where diaspora talents can structure their career paths and connect directly with verified companies, NGOs, and institutions seeking specialized expertise."
                    : "Offrir un espace RH fiable et moderne où les talents de la diaspora peuvent structurer leur parcours et entrer directement en relation avec des entreprises, ONG et institutions vérifiées."}
                </p>
              </div>
            </div>

            <div className={`relative overflow-hidden rounded-2xl p-6 ${GLASS_LIGHT}`}>
              <div className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#EAB308]/16 blur-2xl" />
              <div className="relative space-y-4">
                <h2 className="flex items-center gap-3 text-lg font-bold text-foreground">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAB308] text-slate-950 shadow-md shadow-[#EAB308]/30">
                    <Globe2 className="h-5 w-5" />
                  </div>
                  {isEn ? "Our Vision" : "Notre vision"}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {isEn
                    ? "Build an active, trusted international network turning diaspora expertise into measurable impact through recruitment, advisory, training, and mobility initiatives."
                    : "Bâtir un réseau international actif et de confiance qui transforme l'expertise de la diaspora en impact concret via le recrutement, le conseil, la formation et la mobilité."}
                </p>
              </div>
            </div>
          </div>

          {/* 3 Piliers */}
          <div className="grid gap-6 md:grid-cols-3">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${GLASS_LIGHT}`}
                >
                  <div
                    className={`pointer-events-none absolute -top-10 -right-10 h-24 w-24 rounded-full blur-2xl ${item.glowClass}`}
                  />
                  <div className="relative space-y-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.iconClass}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Coordonnées & Appel à l'action (#0B2545 + lignes fluides) */}
      <section className="relative overflow-hidden bg-[#0B2545] py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-[#0066CC]/28 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-[#EAB308]/18 blur-3xl" />
        <DarkFlowLines />

        <div className="relative mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 md:grid-cols-2">
          <div className="space-y-5">
            <Badge className="rounded-full bg-[#EAB308] px-3.5 py-1 text-xs font-bold text-slate-950">
              {isEn ? "Contact" : "Contact"}
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {isEn ? "Contact the organization" : "Contacter l'organisation"}
            </h2>
            <p className="text-sm leading-relaxed text-blue-100/85">
              {isEn
                ? "Questions about a partnership, recruiter verification, or our HR services? Reach out to our team."
                : "Une question sur un partenariat, la validation de votre compte recruteur ou nos services RH ? Contactez notre équipe."}
            </p>
            <ul className="space-y-3 text-sm text-blue-50/90">
              <li className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/25">
                  <MapPin className="h-4 w-4" />
                </div>
                <span>21 rue du Simplon, 75018 Paris, France</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/25">
                  <Phone className="h-4 w-4" />
                </div>
                <span>+32 466 375 538</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAB308] text-slate-950 shadow-md shadow-[#EAB308]/25">
                  <Mail className="h-4 w-4" />
                </div>
                <span>contact@badocdiaspora.org</span>
              </li>
            </ul>
          </div>

          <div className={`flex flex-col justify-center rounded-2xl p-7 ${GLASS_DARK}`}>
            <div className="space-y-5">
              <h3 className="text-xl font-bold text-white">
                {isEn
                  ? "Ready to join the network?"
                  : "Prêt à rejoindre le réseau ?"}
              </h3>
              <p className="text-sm leading-relaxed text-blue-100/85">
                {isEn
                  ? "Create your free talent profile or apply for a verified recruiter account."
                  : "Créez gratuitement votre profil talent ou demandez un compte recruteur vérifié."}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/connexion"
                  className="group inline-flex h-11 items-center justify-center rounded-xl bg-[#EAB308] px-6 text-sm font-bold text-slate-950 shadow-lg shadow-[#EAB308]/25 transition-colors hover:bg-amber-400"
                >
                  {isEn ? "Join BADOC" : "Rejoindre BADOC"}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/offres"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-white/25 bg-white/8 px-6 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/16"
                >
                  {isEn ? "Browse jobs" : "Voir les offres"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
