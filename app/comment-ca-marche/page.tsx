"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Search,
  ShieldCheck,
  UserPlus,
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
      viewBox="0 0 1440 360"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M-60 280 C 300 80, 680 340, 1060 150 C 1250 55, 1380 100, 1500 50"
        stroke="url(#ccmHeroLine)"
        strokeWidth="1.25"
        strokeOpacity="0.4"
      />
      <path
        d="M-40 120 C 360 320, 760 40, 1180 230 C 1320 290, 1410 250, 1500 190"
        stroke="#EAB308"
        strokeWidth="1"
        strokeOpacity="0.28"
      />
      <circle cx="1060" cy="150" r="3.5" fill="#EAB308" fillOpacity="0.7" />
      <circle cx="360" cy="208" r="3" fill="#38BDF8" fillOpacity="0.65" />
      <circle cx="1180" cy="230" r="2.5" fill="#C8102E" fillOpacity="0.7" />
      <defs>
        <linearGradient id="ccmHeroLine" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0066CC" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.85" />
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
      viewBox="0 0 1440 460"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M-80 340 C 260 120, 620 400, 980 200 C 1220 70, 1360 180, 1520 120"
        stroke="#0066CC"
        strokeWidth="1.25"
        strokeOpacity="0.16"
      />
      <path
        d="M-60 120 C 320 310, 740 70, 1140 270 C 1300 350, 1410 290, 1520 250"
        stroke="#EAB308"
        strokeWidth="1.1"
        strokeOpacity="0.2"
      />
      <circle cx="980" cy="200" r="3" fill="#0066CC" fillOpacity="0.35" />
      <circle cx="1140" cy="270" r="3" fill="#EAB308" fillOpacity="0.45" />
    </svg>
  );
}

function DarkFlowLines() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1440 480"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M-80 140 C 300 380, 720 40, 1120 280 C 1280 375, 1400 310, 1520 250"
        stroke="#C8102E"
        strokeWidth="1.25"
        strokeOpacity="0.32"
      />
      <path
        d="M-60 360 C 280 160, 680 440, 1080 190 C 1260 80, 1390 140, 1520 90"
        stroke="#EAB308"
        strokeWidth="1.1"
        strokeOpacity="0.24"
      />
      <circle cx="1120" cy="280" r="3.5" fill="#C8102E" fillOpacity="0.7" />
      <circle cx="1080" cy="190" r="3" fill="#EAB308" fillOpacity="0.65" />
      <circle cx="300" cy="240" r="2.5" fill="#38BDF8" fillOpacity="0.6" />
    </svg>
  );
}

export default function CommentCaMarchePage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const talentSteps = isEn
    ? [
        {
          step: "01",
          icon: UserPlus,
          title: "Create your account",
          description:
            "Sign up in seconds with your email address to access your private member space.",
        },
        {
          step: "02",
          icon: ShieldCheck,
          title: "Complete & verify your CV",
          description:
            "Add your experience, degrees, and ESCO skills, then choose Private, Anonymized, or Public mode.",
        },
        {
          step: "03",
          icon: CheckCircle2,
          title: "Receive opportunities",
          description:
            "Recruiters contact you through the platform; you read messages in your inbox and via email.",
        },
      ]
    : [
        {
          step: "01",
          icon: UserPlus,
          title: "Créez votre compte",
          description:
            "Inscrivez-vous en quelques secondes avec votre adresse e-mail pour accéder à votre espace membre.",
        },
        {
          step: "02",
          icon: ShieldCheck,
          title: "Complétez et vérifiez votre CV",
          description:
            "Renseignez vos expériences, diplômes et compétences ESCO, puis choisissez le mode Privé, Anonymisé ou Public.",
        },
        {
          step: "03",
          icon: CheckCircle2,
          title: "Recevez des opportunités",
          description:
            "Les recruteurs vous contactent via la plateforme : consultez leurs messages dans votre boîte de réception et par e-mail.",
        },
      ];

  const recruiterSteps = isEn
    ? [
        {
          step: "01",
          icon: Search,
          title: "Search by skill or city",
          description:
            "Filter verified diaspora profiles by profession, location, or reference code.",
        },
        {
          step: "02",
          icon: ShieldCheck,
          title: "Review full profiles",
          description:
            "Consult complete career backgrounds, education, and availability while respecting anonymity.",
        },
        {
          step: "03",
          icon: ArrowRight,
          title: "Contact directly",
          description:
            "Send your opportunity in one click; the talent is notified immediately.",
        },
      ]
    : [
        {
          step: "01",
          icon: Search,
          title: "Recherchez par métier ou ville",
          description:
            "Filtrez les profils vérifiés de la diaspora selon le poste recherché, la localisation ou la référence.",
        },
        {
          step: "02",
          icon: ShieldCheck,
          title: "Consultez les CV complets",
          description:
            "Accédez au parcours détaillé, aux formations et à la disponibilité tout en respectant l'anonymat.",
        },
        {
          step: "03",
          icon: ArrowRight,
          title: "Contactez directement",
          description:
            "Envoyez votre proposition en un clic : le talent est notifié immédiatement.",
        },
      ];

  return (
    <main className="overflow-x-clip bg-background">
      {/* En-tête atmosphérique #0B2545 */}
      <section className="relative overflow-hidden bg-[#0B2545] text-white">
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#0066CC]/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#C8102E]/24 blur-3xl" />
        <HeroFlowLines />

        <div className="relative mx-auto max-w-5xl space-y-5 px-4 py-16 sm:px-6 sm:py-20">
          <Badge className="rounded-full bg-[#C8102E] px-3.5 py-1 text-xs font-semibold tracking-wide text-white uppercase shadow-md shadow-[#C8102E]/30">
            {isEn ? "User Guide" : "Mode d'emploi"}
          </Badge>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {isEn ? "How BADOC works" : "Comment fonctionne BADOC ?"}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-blue-100/85">
            {isEn
              ? "A simple and secure bridge between Congolese diaspora skills and organizations looking for verified expertise."
              : "Une passerelle simple et sécurisée entre les compétences de la diaspora congolaise et les organisations qui recrutent."}
          </p>
        </div>
      </section>

      {/* Ligne tricolore BADOC */}
      <div className="grid h-1 w-full grid-cols-3">
        <div className="bg-[#0066CC]" />
        <div className="bg-[#EAB308]" />
        <div className="bg-[#C8102E]" />
      </div>

      {/* Parcours Talents — fond clair + lignes fluides + liquid mirror */}
      <section className="relative overflow-hidden bg-slate-50 py-16 dark:bg-slate-950/90 sm:py-20">
        <div className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-[#0066CC]/10 blur-3xl dark:bg-[#0066CC]/16" />
        <LightFlowLines />

        <div className="relative mx-auto max-w-5xl space-y-8 px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1.5">
              <Badge className="rounded-full bg-[#0066CC] px-3 py-0.5 text-xs font-semibold text-white">
                {isEn ? "Talents" : "Talents"}
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {isEn ? "For Talents" : "Pour les Talents"}
              </h2>
            </div>
            <Link
              href="/connexion"
              className="group inline-flex h-10 items-center justify-center rounded-xl bg-[#0066CC] px-5 text-sm font-semibold text-white shadow-md shadow-[#0066CC]/25 transition-colors hover:bg-[#0052A3]"
            >
              {isEn ? "Get started" : "Commencer"}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {talentSteps.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className={`group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${GLASS_LIGHT}`}
                >
                  <div className="pointer-events-none absolute -top-10 -right-10 h-24 w-24 rounded-full bg-[#0066CC]/12 blur-2xl" />
                  <div className="relative space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#0066CC]/12 px-2.5 py-1 font-semibold tracking-wide font-bold text-[#0066CC] dark:bg-[#0066CC]/25 dark:text-sky-300">
                        {isEn ? `STEP ${item.step}` : `ÉTAPE ${item.step}`}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/30">
                        <Icon className="h-5 w-5" />
                      </div>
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

      {/* Parcours Recruteurs — bandeau plein bleu profond + lignes fluides */}
      <section className="relative overflow-hidden bg-[#0B2545] py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#C8102E]/22 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-[#0066CC]/25 blur-3xl" />
        <DarkFlowLines />

        <div className="relative mx-auto max-w-5xl space-y-8 px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1.5">
              <Badge className="rounded-full bg-[#EAB308] px-3 py-0.5 text-xs font-bold text-slate-950">
                {isEn ? "Recruiters" : "Recruteurs"}
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {isEn ? "For Recruiters" : "Pour les Recruteurs"}
              </h2>
            </div>
            <Link
              href="/recruteurs"
              className="group inline-flex h-10 items-center justify-center rounded-xl bg-[#C8102E] px-5 text-sm font-semibold text-white shadow-lg shadow-[#C8102E]/30 transition-colors hover:bg-red-700"
            >
              {isEn ? "Search profiles" : "Rechercher des profils"}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {recruiterSteps.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className={`group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/11 ${GLASS_DARK}`}
                >
                  <div className="pointer-events-none absolute -top-10 -right-10 h-24 w-24 rounded-full bg-[#C8102E]/18 blur-2xl" />
                  <div className="relative space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#EAB308] px-2.5 py-1 font-semibold tracking-wide font-bold text-slate-950">
                        {isEn ? `STEP ${item.step}` : `ÉTAPE ${item.step}`}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/30">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <h3 className="text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-blue-100/85">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
