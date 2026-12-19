"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ExternalLink,
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  Globe2,
  GraduationCap,
  Quote,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { ProfilePreviewCard } from "@/components/profile-preview-card";
import { Badge } from "@/components/ui/badge";

type RecentOffer = {
  id: string;
  title: string;
  company_name: string;
  location: string;
  contract_type: string;
};

const SERVICES_DATA = {
  fr: [
    {
      icon: Users,
      iconClass: "bg-[#0066CC] text-white shadow-lg shadow-[#0066CC]/30",
      title: "Gestion des talents",
      description:
        "Solutions cloud pour structurer, valoriser et suivre les compétences des professionnels de la diaspora.",
    },
    {
      icon: Briefcase,
      iconClass: "bg-[#C8102E] text-white shadow-lg shadow-[#C8102E]/30",
      title: "Recrutement et placement",
      description:
        "Mise en relation directe entre les meilleurs profils congolais et les recruteurs locaux ou internationaux.",
    },
    {
      icon: GraduationCap,
      iconClass: "bg-[#EAB308] text-slate-950 shadow-lg shadow-[#EAB308]/30",
      title: "Formation et développement",
      description:
        "Programmes de montée en compétences et certification continue pour renforcer l'employabilité.",
    },
    {
      icon: Compass,
      iconClass: "bg-[#0066CC] text-white shadow-lg shadow-[#0066CC]/30",
      title: "Conseils RH",
      description:
        "Accompagnement stratégique en ressources humaines pour optimiser l'intégration et la rétention des talents.",
    },
    {
      icon: Globe2,
      iconClass: "bg-[#C8102E] text-white shadow-lg shadow-[#C8102E]/30",
      title: "Mobilité internationale",
      description:
        "Facilitation du retour de compétences et des missions hybrides entre l'Europe, l'Amérique et la RDC.",
    },
    {
      icon: Building2,
      iconClass: "bg-[#EAB308] text-slate-950 shadow-lg shadow-[#EAB308]/30",
      title: "Support aux entreprises",
      description:
        "Assistance technique et opérationnelle pour les organisations souhaitant collaborer avec la diaspora.",
    },
  ],
  en: [
    {
      icon: Users,
      iconClass: "bg-[#0066CC] text-white shadow-lg shadow-[#0066CC]/30",
      title: "Talent Management",
      description:
        "Cloud solutions to structure, showcase, and track the skills of Congolese diaspora professionals.",
    },
    {
      icon: Briefcase,
      iconClass: "bg-[#C8102E] text-white shadow-lg shadow-[#C8102E]/30",
      title: "Recruitment & Placement",
      description:
        "Direct connection between top Congolese talent and local or international recruiters.",
    },
    {
      icon: GraduationCap,
      iconClass: "bg-[#EAB308] text-slate-950 shadow-lg shadow-[#EAB308]/30",
      title: "Training & Development",
      description:
        "Upskilling programs and continuous certification to strengthen long-term employability.",
    },
    {
      icon: Compass,
      iconClass: "bg-[#0066CC] text-white shadow-lg shadow-[#0066CC]/30",
      title: "HR Advisory",
      description:
        "Strategic human resources support to optimize onboarding and talent retention.",
    },
    {
      icon: Globe2,
      iconClass: "bg-[#C8102E] text-white shadow-lg shadow-[#C8102E]/30",
      title: "International Mobility",
      description:
        "Facilitating skills return and hybrid missions between Europe, North America, and the DRC.",
    },
    {
      icon: Building2,
      iconClass: "bg-[#EAB308] text-slate-950 shadow-lg shadow-[#EAB308]/30",
      title: "Business Support",
      description:
        "Technical and operational assistance for organizations partnering with the diaspora.",
    },
  ],
};

// Classes "liquid mirror" (zéro bordure colorée)
const GLASS_LIGHT =
  "rounded-2xl border border-white/85 bg-white/75 backdrop-blur-md shadow-[0_10px_30px_rgba(11,37,69,0.07),inset_0_1px_0_rgba(255,255,255,0.95)] transition-all duration-300 hover:-translate-y-1 hover:bg-white/92 hover:shadow-[0_16px_40px_rgba(11,37,69,0.12),inset_0_1px_0_rgba(255,255,255,1)] dark:border-white/12 dark:bg-white/6 dark:shadow-[0_10px_30px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.16)] dark:hover:bg-white/10";

const GLASS_DARK =
  "rounded-2xl border border-white/16 bg-white/7 backdrop-blur-md shadow-[0_10px_32px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.22)] transition-all duration-300 hover:-translate-y-1 hover:bg-white/12 hover:shadow-[0_16px_40px_rgba(0,0,0,0.36),inset_0_1px_0_rgba(255,255,255,0.3)]";

// Fines courbes fluides A2 pour les sections claires
function LightFlowLines() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 600"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <path
        d="M-60,460 C260,340 480,520 820,310 C1120,120 1280,260 1500,110"
        fill="none"
        stroke="#0066CC"
        strokeOpacity="0.22"
        strokeWidth="1.4"
      />
      <path
        d="M-40,160 C280,310 580,90 920,260 C1180,390 1320,220 1500,320"
        fill="none"
        stroke="#EAB308"
        strokeOpacity="0.28"
        strokeWidth="1.4"
      />
      <path
        d="M-60,340 C240,210 540,420 860,210 C1140,30 1300,380 1500,220"
        fill="none"
        stroke="#C8102E"
        strokeOpacity="0.16"
        strokeWidth="1.2"
      />
      <circle cx="310" cy="398" r="4" fill="#0066CC" fillOpacity="0.38" />
      <circle cx="920" cy="260" r="4.5" fill="#EAB308" fillOpacity="0.48" />
      <circle cx="1140" cy="142" r="4" fill="#C8102E" fillOpacity="0.32" />
    </svg>
  );
}

// Fines courbes fluides A2 pour les sections bleu profond #0B2545
function DarkFlowLines() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 520"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <path
        d="M-60,380 C280,240 520,460 880,260 C1160,100 1320,220 1500,90"
        fill="none"
        stroke="#60A5FA"
        strokeOpacity="0.28"
        strokeWidth="1.3"
      />
      <path
        d="M-40,140 C300,280 620,80 960,240 C1200,350 1350,180 1500,260"
        fill="none"
        stroke="#EAB308"
        strokeOpacity="0.26"
        strokeWidth="1.2"
      />
      <circle cx="360" cy="322" r="4" fill="#60A5FA" fillOpacity="0.55" />
      <circle cx="960" cy="240" r="4.5" fill="#EAB308" fillOpacity="0.55" />
      <circle cx="1220" cy="148" r="3.5" fill="#F87171" fillOpacity="0.5" />
    </svg>
  );
}

export function HomeContent({
  demoProfile,
  recentOffers = [],
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  demoProfile: any;
  recentOffers?: RecentOffer[];
}) {
  const { lang, t } = useLanguage();
  const isEn = lang === "en";
  const services = SERVICES_DATA[lang];

  const fallbackOffers = isEn
    ? [
        {
          id: "sample-1",
          location: "Bukavu, South Kivu",
          contract_type: "Full-time",
          title: "Data Analyst Junior",
          company_name: "Banque de l'Est",
          badge: "92 %",
          badgeClass: "bg-[#EAB308] text-slate-950",
          accentClass: "text-[#0066CC] dark:text-sky-400",
        },
        {
          id: "sample-2",
          location: "Uvira",
          contract_type: "Mission / Full-time",
          title: "Digital Communications Officer",
          company_name: "ONG Horizon Afrique",
          badge: "88 %",
          badgeClass: "bg-[#0066CC] text-white",
          accentClass: "text-[#C8102E] dark:text-rose-400",
        },
        {
          id: "sample-3",
          location: "Goma",
          contract_type: "Hybrid",
          title: "Frontend Web Developer",
          company_name: "Agence Digitale Kivu",
          badge: "85 %",
          badgeClass: "bg-[#C8102E] text-white",
          accentClass: "text-amber-700 dark:text-amber-400",
        },
      ]
    : [
        {
          id: "sample-1",
          location: "Bukavu, Sud-Kivu",
          contract_type: "CDI",
          title: "Data Analyst Junior",
          company_name: "Banque de l'Est",
          badge: "92 %",
          badgeClass: "bg-[#EAB308] text-slate-950",
          accentClass: "text-[#0066CC] dark:text-sky-400",
        },
        {
          id: "sample-2",
          location: "Uvira",
          contract_type: "Mission / Temps plein",
          title: "Chargé de Communication Digitale",
          company_name: "ONG Horizon Afrique",
          badge: "88 %",
          badgeClass: "bg-[#0066CC] text-white",
          accentClass: "text-[#C8102E] dark:text-rose-400",
        },
        {
          id: "sample-3",
          location: "Goma",
          contract_type: "Hybride",
          title: "Développeur Web Frontend",
          company_name: "Agence Digitale Kivu",
          badge: "85 %",
          badgeClass: "bg-[#C8102E] text-white",
          accentClass: "text-amber-700 dark:text-amber-400",
        },
      ];

  const testimonials = isEn
    ? [
        {
          initials: "MK",
          avatarClass: "bg-[#0066CC] text-white",
          name: "Mireille K.",
          role: "Project Management Consultant",
          quote:
            "Thanks to BADOC, I structured my background to European standards and landed a consulting mission in Kinshasa.",
        },
        {
          initials: "JM",
          avatarClass: "bg-[#C8102E] text-white",
          name: "Jean-Claude M.",
          role: "Web Developer",
          quote:
            "The platform allowed me to highlight my technical skills anonymously before connecting with serious agencies.",
        },
        {
          initials: "AN",
          avatarClass: "bg-[#EAB308] text-slate-950",
          name: "Aline N.",
          role: "Communications Manager",
          quote:
            "An essential bridge between expertise gained abroad and the real needs of organizations on the ground.",
        },
      ]
    : [
        {
          initials: "MK",
          avatarClass: "bg-[#0066CC] text-white",
          name: "Mireille K.",
          role: "Consultante en Gestion de Projet",
          quote:
            "Grâce à BADOC, j'ai pu structurer mon parcours selon les standards européens et décrocher une mission de conseil à Kinshasa.",
        },
        {
          initials: "JM",
          avatarClass: "bg-[#C8102E] text-white",
          name: "Jean-Claude M.",
          role: "Développeur Web",
          quote:
            "La plateforme m'a permis de mettre mes compétences techniques en avant de façon anonymisée avant d'entrer en contact avec des agences sérieuses.",
        },
        {
          initials: "AN",
          avatarClass: "bg-[#EAB308] text-slate-950",
          name: "Aline N.",
          role: "Responsable Communication",
          quote:
            "Un outil indispensable pour faire le pont entre l'expertise acquise à l'étranger et les besoins réels des organisations sur le terrain.",
        },
      ];

  const trustHighlights = isEn
    ? [
        {
          icon: ShieldCheck,
          iconBg: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/30",
          title: "Verified ecosystem",
          subtitle: "Profiles & recruiters reviewed",
        },
        {
          icon: Award,
          iconBg: "bg-[#EAB308] text-slate-950 shadow-md shadow-[#EAB308]/30",
          title: "ESCO standard",
          subtitle: "Internationally mapped skills",
        },
        {
          icon: Globe2,
          iconBg: "bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/30",
          title: "Global network",
          subtitle: "Diaspora, DRC & international",
        },
      ]
    : [
        {
          icon: ShieldCheck,
          iconBg: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/30",
          title: "Écosystème vérifié",
          subtitle: "Profils & recruteurs validés",
        },
        {
          icon: Award,
          iconBg: "bg-[#EAB308] text-slate-950 shadow-md shadow-[#EAB308]/30",
          title: "Référentiel ESCO",
          subtitle: "Compétences normées Europe",
        },
        {
          icon: Globe2,
          iconBg: "bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/30",
          title: "Réseau international",
          subtitle: "Diaspora, RDC & étranger",
        },
      ];

  return (
    <main className="overflow-x-clip bg-background">
      {/* 1. Hero lumineux inspiré de la couverture PDF */}
      <section className="relative overflow-hidden bg-[#0B2545] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 82% 20%, rgba(0,102,204,0.52) 0%, transparent 48%), radial-gradient(circle at 12% 78%, rgba(200,16,46,0.28) 0%, transparent 45%), radial-gradient(circle at 60% 90%, rgba(234,179,8,0.18) 0%, transparent 42%)",
          }}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 640"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        >
          <g stroke="#93C5FD" strokeWidth="1" fill="none">
            <circle cx="960" cy="180" r="170" />
            <circle cx="960" cy="180" r="280" />
            <circle cx="960" cy="180" r="390" />
            <line x1="0" y1="540" x2="1200" y2="260" />
          </g>
          <circle cx="790" cy="180" r="4.5" fill="#EAB308" />
          <circle cx="960" cy="10" r="4" fill="#93C5FD" />
          <circle cx="1060" cy="390" r="4.5" fill="#C8102E" />
        </svg>

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24">
          <div className="space-y-7 lg:col-span-6">
            <span
              style={{
                backgroundColor: "#EAB308",
                color: "#020617",
                border: "none",
              }}
              className="inline-flex items-center rounded-full px-4 py-1.5 text-xs font-bold tracking-wider uppercase shadow-md shadow-[#EAB308]/25"
            >
              {t.hero.badge}
            </span>

            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
              {t.hero.titleStart}
              <span className="text-[#EAB308]">{t.hero.titleHighlight}</span>.
            </h1>

            <div className="h-1 w-20 rounded-full bg-linear-to-r from-[#0066CC] via-[#EAB308] to-[#C8102E]" />

            <p className="max-w-xl text-base leading-relaxed text-blue-100/90 sm:text-lg">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap gap-3.5 pt-1">
              <Link
                href="/connexion"
                className="group inline-flex h-12 items-center justify-center rounded-xl bg-[#EAB308] px-7 text-sm font-bold text-slate-950 shadow-lg shadow-[#EAB308]/25 transition-all hover:-translate-y-0.5 hover:bg-amber-400"
              >
                {t.hero.ctaJoin}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/recruteurs"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-white/25 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] transition-all hover:-translate-y-0.5 hover:bg-white/18"
              >
                {t.hero.ctaRecruiters}
              </Link>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2.5 pt-2 text-xs font-medium text-blue-100/90 sm:text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#EAB308]" />
                <span>{t.hero.check1}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                <span>{t.hero.check2}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-rose-400" />
                <span>{t.hero.check3}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-white/20 bg-white/8 p-2 backdrop-blur-md shadow-[0_24px_60px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.3)]">
              <div className="overflow-hidden rounded-2xl bg-[#071930]">
                <Image
                  src="/hero-badoc.jpeg"
                  alt="BADOC Diaspora"
                  width={1200}
                  height={900}
                  priority
                  className="h-[320px] w-full object-cover sm:h-[380px]"
                />
                <div className="px-6 py-4 text-white">
                  <p className="text-[11px] font-bold tracking-wider text-[#EAB308] uppercase">
                    {t.hero.photoTag}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-blue-50/95">
                    {t.hero.photoCaption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bandeau de confiance liquid mirror */}
        <div className="relative z-10 border-t border-white/10 bg-[#071930]/60 backdrop-blur-md">
          <div className="mx-auto grid max-w-6xl gap-4 px-4 py-6 sm:grid-cols-3 sm:px-6">
            {trustHighlights.map((item) => {
              const Icon = item.icon;
              const isEsco = item.title.toLowerCase().includes("esco");

              const content = (
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.iconBg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="flex items-center gap-1.5 text-sm font-bold text-white">
                      {item.title}
                      {isEsco && (
                        <ExternalLink className="h-3.5 w-3.5 text-[#EAB308]" />
                      )}
                    </p>
                    <p className="text-xs text-blue-100/80">{item.subtitle}</p>
                  </div>
                </div>
              );

              return isEsco ? (
                <a
                  key={item.title}
                  href="https://esco.ec.europa.eu/fr/classification/occupation_main#overlayspin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="-m-2 rounded-xl p-2 transition-colors hover:bg-white/10"
                >
                  {content}
                </a>
              ) : (
                <div key={item.title}>{content}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Offres récentes (3 en ligne) & CV horizontal pleine largeur — Variant A2 */}
      <section className="relative overflow-hidden bg-slate-100 py-20 dark:bg-[#09182D]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 12% 20%, rgba(0,102,204,0.10) 0%, transparent 45%), radial-gradient(circle at 86% 78%, rgba(234,179,8,0.12) 0%, transparent 42%), radial-gradient(circle at 50% 50%, rgba(200,16,46,0.06) 0%, transparent 45%)",
          }}
        />
        <LightFlowLines />

        <div className="relative z-10 mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
          <div className="space-y-3 text-center">
            <span
              style={{
                backgroundColor: "#EAB308",
                color: "#020617",
                border: "none",
              }}
              className="inline-flex items-center rounded-full px-4 py-1 text-xs font-bold tracking-wider uppercase shadow-md shadow-[#EAB308]/25"
            >
              {isEn ? "Platform preview" : "Aperçu de la plateforme"}
            </span>

            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              {isEn
                ? "Recent opportunities & structured profiles"
                : "Offres récentes & profils structurés"}
            </h2>
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {isEn
                ? "Explore opportunities posted on the network and how each skill is highlighted for recruiters."
                : "Découvrez les opportunités publiées sur le réseau et la façon dont chaque compétence est valorisée auprès des recruteurs."}
            </p>
          </div>

          {/* Rangée symétrique : 3 offres côte à côte */}
          <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-xs font-bold tracking-wider text-foreground/70 uppercase">
                {isEn ? "Recent jobs" : "Offres récentes"}
              </h3>
              <Link
                href="/offres"
                className="group inline-flex items-center gap-1 text-xs font-bold text-[#0066CC] hover:underline dark:text-sky-400"
              >
                {isEn ? "View all & apply" : "Voir toutes & postuler"}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {recentOffers.length > 0
                ? recentOffers.map((offer, index) => (
                    <Link
                      key={offer.id}
                      href="/offres"
                      className={`flex flex-col justify-between p-5 ${GLASS_LIGHT}`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <span
                            className={`text-xs font-semibold ${
                              index % 2 === 0
                                ? "text-[#0066CC] dark:text-sky-400"
                                : "text-[#C8102E] dark:text-rose-400"
                            }`}
                          >
                            {offer.location}
                          </span>
                          <Badge className="shrink-0 rounded-full bg-[#EAB308] text-[11px] font-bold text-slate-950">
                            {isEn ? "Open" : "Ouverte"}
                          </Badge>
                        </div>
                        <p className="text-base font-bold text-foreground">
                          {offer.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {offer.company_name}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3 text-xs dark:border-white/10">
                        <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 font-medium text-foreground/80 dark:bg-white/10">
                          {offer.contract_type}
                        </span>
                        <span className="inline-flex items-center gap-1 font-bold text-[#0066CC] dark:text-sky-400">
                          {isEn ? "View offer" : "Voir l'offre"}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </Link>
                  ))
                : fallbackOffers.map((offer) => (
                    <Link
                      key={offer.id}
                      href="/offres"
                      className={`flex flex-col justify-between p-5 ${GLASS_LIGHT}`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <span className={`text-xs font-semibold ${offer.accentClass}`}>
                            {offer.location}
                          </span>
                          <Badge
                            className={`shrink-0 rounded-full text-[11px] font-bold ${offer.badgeClass}`}
                          >
                            {offer.badge}
                          </Badge>
                        </div>
                        <p className="text-base font-bold text-foreground">
                          {offer.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {offer.company_name}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3 text-xs dark:border-white/10">
                        <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 font-medium text-foreground/80 dark:bg-white/10">
                          {offer.contract_type}
                        </span>
                        <span className="inline-flex items-center gap-1 font-bold text-[#0066CC] dark:text-sky-400">
                          {isEn ? "View offer" : "Voir l'offre"}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </Link>
                  ))}
            </div>
          </div>

          {/* Aperçu CV horizontal pleine largeur */}
          <div className="space-y-3">
            <h3 className="px-1 text-xs font-bold tracking-wider text-foreground/70 uppercase">
              {isEn ? "Verified profile sample" : "Exemple de profil validé"}
            </h3>
            <ProfilePreviewCard profile={demoProfile} />
          </div>
        </div>
      </section>

      {/* 3. Nos Services RH : Proposition 1 (courbes fluides + cartes liquid mirror) */}
      <section className="relative overflow-hidden bg-background py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 88% 18%, rgba(234,179,8,0.10) 0%, transparent 42%), radial-gradient(circle at 12% 82%, rgba(0,102,204,0.09) 0%, transparent 42%)",
          }}
        />
        <LightFlowLines />

        <div className="relative z-10 mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
          <div className="max-w-2xl space-y-3">
            <Badge className="rounded-full bg-[#0066CC] px-3.5 py-1 font-semibold text-white shadow-sm">
              {isEn ? "Our Services" : "Nos Services"}
            </Badge>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              {isEn
                ? "HR solutions tailored to the diaspora and companies"
                : "Des solutions RH adaptées à la diaspora et aux entreprises"}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {isEn
                ? "Six support pillars to facilitate integration, placement, and professional growth."
                : "Six piliers d'accompagnement pour faciliter l'intégration, le placement et le développement professionnel."}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className={`p-6 ${GLASS_LIGHT}`}>
                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${service.iconClass}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 text-base font-bold text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Témoignages : bandeau bleu profond #0B2545 + courbes lumineuses */}
      <section className="relative overflow-hidden bg-[#0B2545] py-20 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 18% 30%, rgba(0,102,204,0.36) 0%, transparent 45%), radial-gradient(circle at 86% 75%, rgba(200,16,46,0.22) 0%, transparent 45%)",
          }}
        />
        <DarkFlowLines />

        <div className="relative z-10 mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
          <div className="max-w-2xl space-y-3">
            <Badge className="rounded-full bg-[#C8102E] px-3.5 py-1 font-semibold text-white shadow-sm">
              {isEn ? "Testimonials" : "Témoignages"}
            </Badge>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {isEn ? "They trust BADOC" : "Ils font confiance à BADOC"}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <div
                key={item.name}
                className={`flex flex-col justify-between p-6 ${GLASS_DARK}`}
              >
                <div className="space-y-4">
                  <Quote className="h-7 w-7 text-[#EAB308]" />
                  <p className="text-sm leading-relaxed text-blue-50/90">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xs font-bold shadow-md ${item.avatarClass}`}
                  >
                    {item.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{item.name}</p>
                    <p className="text-xs text-blue-100/75">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bandeau d'appel à l'action final avec courbes lumineuses internes */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-linear-to-br from-[#0052A3] via-[#0066CC] to-[#0B2545] px-6 py-14 text-center text-white shadow-[0_24px_60px_rgba(0,102,204,0.28),inset_0_1px_0_rgba(255,255,255,0.25)] sm:px-12">
          <svg
            aria-hidden="true"
            viewBox="0 0 1100 320"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
          >
            <path
              d="M-40,260 C260,120 560,310 1140,60"
              fill="none"
              stroke="#93C5FD"
              strokeWidth="1.5"
            />
            <path
              d="M-40,120 C320,280 720,40 1140,220"
              fill="none"
              stroke="#EAB308"
              strokeWidth="1.2"
              strokeOpacity="0.6"
            />
          </svg>

          <div className="relative z-10 mx-auto max-w-2xl space-y-5">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              {isEn
                ? "Ready to activate the synergy of skills?"
                : "Prêt à activer la synergie des compétences ?"}
            </h2>
            <p className="text-sm leading-relaxed text-white/90 sm:text-base">
              {isEn
                ? "Create your free talent profile in minutes or apply as a verified recruiter to publish jobs and reach diaspora experts."
                : "Créez gratuitement votre profil talent en quelques minutes ou rejoignez-nous comme recruteur vérifié pour publier vos offres."}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <Link
                href="/connexion"
                className="group inline-flex h-12 items-center justify-center rounded-xl bg-[#EAB308] px-7 text-sm font-bold text-slate-950 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-amber-400"
              >
                {isEn ? "Create my free account" : "Créer mon compte gratuit"}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/offres"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-white/30 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-all hover:-translate-y-0.5 hover:bg-white/20"
              >
                {isEn ? "Explore job offers" : "Découvrir les offres"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
