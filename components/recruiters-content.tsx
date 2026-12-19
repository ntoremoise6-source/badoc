"use client";

import Link from "next/link";
import {
  Award,
  CheckCircle2,
  Globe2,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import {
  RecruiterTalentCard,
  type SearchableCv,
} from "@/components/recruiter-talent-card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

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
        d="M-60 300 C 280 90, 680 390, 1060 170 C 1250 65, 1380 120, 1500 60"
        stroke="url(#recHeroLine)"
        strokeWidth="1.25"
        strokeOpacity="0.4"
      />
      <path
        d="M-40 120 C 340 330, 760 40, 1180 250 C 1320 320, 1410 270, 1500 210"
        stroke="#EAB308"
        strokeWidth="1"
        strokeOpacity="0.3"
      />
      <circle cx="1060" cy="170" r="3.5" fill="#EAB308" fillOpacity="0.72" />
      <circle cx="1180" cy="250" r="3" fill="#38BDF8" fillOpacity="0.7" />
      <circle cx="340" cy="222" r="2.5" fill="#C8102E" fillOpacity="0.65" />
      <defs>
        <linearGradient id="recHeroLine" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0066CC" stopOpacity="0.1" />
          <stop offset="48%" stopColor="#38BDF8" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#C8102E" stopOpacity="0.5" />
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
      viewBox="0 0 1440 520"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M-80 160 C 280 40, 620 320, 980 140 C 1220 20, 1360 150, 1520 90"
        stroke="#0066CC"
        strokeWidth="1.25"
        strokeOpacity="0.15"
      />
      <path
        d="M-60 400 C 320 240, 720 480, 1120 320 C 1300 245, 1410 310, 1520 270"
        stroke="#EAB308"
        strokeWidth="1.1"
        strokeOpacity="0.2"
      />
      <circle cx="980" cy="140" r="3" fill="#0066CC" fillOpacity="0.35" />
      <circle cx="1120" cy="320" r="3" fill="#EAB308" fillOpacity="0.45" />
    </svg>
  );
}

function DarkFlowLines() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1440 620"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M-80 480 C 280 220, 680 560, 1080 280 C 1280 140, 1400 210, 1520 150"
        stroke="#38BDF8"
        strokeWidth="1.2"
        strokeOpacity="0.28"
      />
      <path
        d="M-60 140 C 320 380, 740 80, 1160 340 C 1320 440, 1420 370, 1520 310"
        stroke="#C8102E"
        strokeWidth="1.1"
        strokeOpacity="0.26"
      />
      <circle cx="1080" cy="280" r="3.5" fill="#EAB308" fillOpacity="0.7" />
      <circle cx="1160" cy="340" r="3" fill="#C8102E" fillOpacity="0.65" />
      <circle cx="320" cy="252" r="2.5" fill="#38BDF8" fillOpacity="0.65" />
    </svg>
  );
}

export function RecruitersContent({
  talentList,
  keyword,
}: {
  talentList: SearchableCv[];
  keyword: string;
}) {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const reasons = isEn
    ? [
        {
          icon: Award,
          iconClass: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/30",
          glowClass: "bg-[#0066CC]/20",
          title: "Qualified diaspora talent pool",
          description:
            "Access engineers, analysts, project managers, and senior executives based in Europe, North America, and Africa.",
        },
        {
          icon: ShieldCheck,
          iconClass: "bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/30",
          glowClass: "bg-[#C8102E]/20",
          title: "Verified skills & degrees",
          description:
            "Profiles follow the European ESCO framework with private document verification for reliable shortlisting.",
        },
        {
          icon: Sparkles,
          iconClass: "bg-[#EAB308] text-slate-950 shadow-md shadow-[#EAB308]/30",
          glowClass: "bg-[#EAB308]/18",
          title: "Direct and secure outreach",
          description:
            "Contact any talent in one click: they receive your message by email and in their BADOC member space.",
        },
        {
          icon: Globe2,
          iconClass: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/30",
          glowClass: "bg-[#0066CC]/20",
          title: "Mobility & skills return",
          description:
            "Quickly identify professionals ready for on-site missions (Kinshasa, Bukavu, Goma, Lubumbashi) or remote collaboration.",
        },
      ]
    : [
        {
          icon: Award,
          iconClass: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/30",
          glowClass: "bg-[#0066CC]/20",
          title: "Vivier qualifié de la diaspora",
          description:
            "Accédez à des ingénieurs, analystes, gestionnaires de projets et cadres expérimentés basés en Europe, en Amérique du Nord et en Afrique.",
        },
        {
          icon: ShieldCheck,
          iconClass: "bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/30",
          glowClass: "bg-[#C8102E]/20",
          title: "Compétences & diplômes vérifiés",
          description:
            "Les profils s'appuient sur le référentiel européen ESCO et une vérification documentaire privée pour fiabiliser vos présélections.",
        },
        {
          icon: Sparkles,
          iconClass: "bg-[#EAB308] text-slate-950 shadow-md shadow-[#EAB308]/30",
          glowClass: "bg-[#EAB308]/18",
          title: "Prise de contact directe et sécurisée",
          description:
            "Contactez un talent en un clic sans intermédiaire : il reçoit votre message par e-mail et dans son espace membre BADOC.",
        },
        {
          icon: Globe2,
          iconClass: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/30",
          glowClass: "bg-[#0066CC]/20",
          title: "Mobilité & retour de compétences",
          description:
            "Identifiez rapidement les profils prêts pour des missions sur place (Kinshasa, Bukavu, Goma, Lubumbashi) ou en collaboration à distance.",
        },
      ];

  return (
    <main className="overflow-x-clip bg-background">
      {/* En-tête atmosphérique #0B2545 & recherche */}
      <section className="relative overflow-hidden bg-[#0B2545] text-white">
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#0066CC]/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#C8102E]/25 blur-3xl" />
        <HeroFlowLines />

        <div className="relative mx-auto max-w-5xl space-y-5 px-4 py-16 sm:px-6 sm:py-20">
          <Badge className="rounded-full bg-[#EAB308] px-3.5 py-1 text-xs font-bold tracking-wide text-slate-950 uppercase shadow-md shadow-[#EAB308]/25">
            {isEn ? "Recruiter Space" : "Espace Recruteurs"}
          </Badge>
          <h1 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {isEn
              ? "Search verified skills"
              : "Rechercher des compétences vérifiées"}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-blue-100/85">
            {isEn
              ? "Browse profiles published by diaspora professionals and directly contact the right talent for your projects."
              : "Explorez les profils publiés par les professionnels de la diaspora et contactez directement les talents adaptés à vos besoins."}
          </p>

          <form method="GET" className="flex max-w-xl flex-col gap-2.5 pt-2 sm:flex-row">
            <Input
              name="q"
              defaultValue={keyword}
              placeholder={
                isEn
                  ? "Role or city (e.g. civil engineer, Brussels, Bukavu...)"
                  : "Métier ou ville (ex: génie civil, Bruxelles, Bukavu...)"
              }
              className="h-11 rounded-xl border-white/20 bg-white/10 text-white placeholder:text-blue-100/65 backdrop-blur-md focus-visible:border-white/40 focus-visible:ring-white/20"
            />
            <button
              type="submit"
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl bg-[#0066CC] px-6 text-sm font-semibold text-white shadow-lg shadow-[#0066CC]/35 transition-colors hover:bg-[#0052A3]"
            >
              <Search className="mr-2 h-4 w-4" />
              {isEn ? "Search" : "Rechercher"}
            </button>
          </form>
        </div>
      </section>

      {/* Ligne tricolore BADOC */}
      <div className="grid h-1 w-full grid-cols-3">
        <div className="bg-[#0066CC]" />
        <div className="bg-[#EAB308]" />
        <div className="bg-[#C8102E]" />
      </div>

      {/* Résultats de recherche sur fond clair + lignes fluides */}
      <section className="relative overflow-hidden bg-slate-50 py-14 dark:bg-slate-950/90 sm:py-16">
        <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#0066CC]/8 blur-3xl dark:bg-[#0066CC]/14" />
        <LightFlowLines />

        <div className="relative mx-auto max-w-5xl space-y-6 px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-muted-foreground">
              <span className="font-bold text-foreground">
                {talentList.length}
              </span>{" "}
              {isEn ? "available profile(s)" : "profil(s) disponible(s)"}
              {keyword
                ? isEn
                  ? ` for “${keyword}”`
                  : ` pour « ${keyword} »`
                : ""}
            </p>
            {keyword && (
              <Link
                href="/recruteurs"
                className="inline-flex h-8 items-center rounded-lg px-3 text-xs font-semibold text-[#0066CC] transition-colors hover:bg-[#0066CC]/10 dark:text-sky-400"
              >
                {isEn ? "Reset search" : "Réinitialiser la recherche"}
              </Link>
            )}
          </div>

          {talentList.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2">
              {talentList.map((cv) => (
                <RecruiterTalentCard key={cv.id} cv={cv} />
              ))}
            </div>
          ) : (
            <div className={`rounded-2xl p-12 text-center text-sm text-muted-foreground ${GLASS_LIGHT}`}>
              {isEn
                ? "No published profile matches your search yet."
                : "Aucun profil publié ne correspond à votre recherche pour le moment."}
            </div>
          )}
        </div>
      </section>

      {/* Section : Pourquoi recruter avec BADOC ? (#0B2545 + lignes fluides) */}
      <section className="relative overflow-hidden bg-[#0B2545] py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full bg-[#0066CC]/28 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-[#C8102E]/22 blur-3xl" />
        <DarkFlowLines />

        <div className="relative mx-auto max-w-5xl space-y-10 px-4 sm:px-6">
          <div className="max-w-2xl space-y-3">
            <Badge className="rounded-full bg-[#0066CC] px-3.5 py-1 text-xs font-semibold text-white shadow-md shadow-[#0066CC]/30">
              {isEn ? "Why choose BADOC?" : "Pourquoi choisir BADOC ?"}
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {isEn
                ? "Hire faster through the synergy of skills"
                : "Recrutez plus vite grâce à la synergie des compétences"}
            </h2>
            <p className="text-sm leading-relaxed text-blue-100/85 sm:text-base">
              {isEn
                ? "BADOC supports companies, NGOs, and public institutions in identifying rare talent across the diaspora."
                : "BADOC accompagne les entreprises, ONG et institutions publiques dans l'identification de profils rares issus de la diaspora."}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {reasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <div
                  key={reason.title}
                  className={`group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/11 ${GLASS_DARK}`}
                >
                  <div
                    className={`pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full blur-2xl ${reason.glowClass}`}
                  />
                  <div className="relative flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${reason.iconClass}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-base font-bold text-white">
                        {reason.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-blue-100/85">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5 ${GLASS_DARK}`}>
            <div className="flex items-center gap-3 text-sm text-white">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#EAB308]" />
              <span>
                {isEn
                  ? "Need tailored HR support or targeted placement?"
                  : "Besoin d'un accompagnement RH sur mesure ou d'un placement ciblé ?"}
              </span>
            </div>
            <Link
              href="/comment-ca-marche"
              className="inline-flex h-10 items-center justify-center rounded-xl bg-[#EAB308] px-5 text-sm font-bold text-slate-950 shadow-lg shadow-[#EAB308]/25 transition-colors hover:bg-amber-400"
            >
              {isEn ? "See how it works" : "Découvrir le fonctionnement"}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
