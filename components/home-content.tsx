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
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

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
      iconClass: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/25",
      topBorderClass: "border-t-[#0066CC]",
      title: "Gestion des talents",
      description:
        "Solutions cloud pour structurer, valoriser et suivre les compétences des professionnels de la diaspora.",
    },
    {
      icon: Briefcase,
      iconClass: "bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/25",
      topBorderClass: "border-t-[#C8102E]",
      title: "Recrutement et placement",
      description:
        "Mise en relation directe entre les meilleurs profils congolais et les recruteurs locaux ou internationaux.",
    },
    {
      icon: GraduationCap,
      iconClass: "bg-[#EAB308] text-slate-950 shadow-md shadow-[#EAB308]/25",
      topBorderClass: "border-t-[#EAB308]",
      title: "Formation et développement",
      description:
        "Programmes de montée en compétences et certification continue pour renforcer l'employabilité.",
    },
    {
      icon: Compass,
      iconClass: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/25",
      topBorderClass: "border-t-[#0066CC]",
      title: "Conseils RH",
      description:
        "Accompagnement stratégique en ressources humaines pour optimiser l'intégration et la rétention des talents.",
    },
    {
      icon: Globe2,
      iconClass: "bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/25",
      topBorderClass: "border-t-[#C8102E]",
      title: "Mobilité internationale",
      description:
        "Facilitation du retour de compétences et des missions hybrides entre l'Europe, l'Amérique et la RDC.",
    },
    {
      icon: Building2,
      iconClass: "bg-[#EAB308] text-slate-950 shadow-md shadow-[#EAB308]/25",
      topBorderClass: "border-t-[#EAB308]",
      title: "Support aux entreprises",
      description:
        "Assistance technique et opérationnelle pour les organisations souhaitant collaborer avec la diaspora.",
    },
  ],
  en: [
    {
      icon: Users,
      iconClass: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/25",
      topBorderClass: "border-t-[#0066CC]",
      title: "Talent Management",
      description:
        "Cloud solutions to structure, showcase, and track the skills of Congolese diaspora professionals.",
    },
    {
      icon: Briefcase,
      iconClass: "bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/25",
      topBorderClass: "border-t-[#C8102E]",
      title: "Recruitment & Placement",
      description:
        "Direct connection between top Congolese talent and local or international recruiters.",
    },
    {
      icon: GraduationCap,
      iconClass: "bg-[#EAB308] text-slate-950 shadow-md shadow-[#EAB308]/25",
      topBorderClass: "border-t-[#EAB308]",
      title: "Training & Development",
      description:
        "Upskilling programs and continuous certification to strengthen long-term employability.",
    },
    {
      icon: Compass,
      iconClass: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/25",
      topBorderClass: "border-t-[#0066CC]",
      title: "HR Advisory",
      description:
        "Strategic human resources support to optimize onboarding and talent retention.",
    },
    {
      icon: Globe2,
      iconClass: "bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/25",
      topBorderClass: "border-t-[#C8102E]",
      title: "International Mobility",
      description:
        "Facilitating skills return and hybrid missions between Europe, North America, and the DRC.",
    },
    {
      icon: Building2,
      iconClass: "bg-[#EAB308] text-slate-950 shadow-md shadow-[#EAB308]/25",
      topBorderClass: "border-t-[#EAB308]",
      title: "Business Support",
      description:
        "Technical and operational assistance for organizations partnering with the diaspora.",
    },
  ],
};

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
          iconBg: "bg-[#0066CC] text-white",
          title: "Verified ecosystem",
          subtitle: "Profiles & recruiters reviewed",
        },
        {
          icon: Award,
          iconBg: "bg-[#EAB308] text-slate-950",
          title: "ESCO standard",
          subtitle: "Internationally mapped skills",
        },
        {
          icon: Globe2,
          iconBg: "bg-[#C8102E] text-white",
          title: "Global network",
          subtitle: "Diaspora, DRC & international",
        },
      ]
    : [
        {
          icon: ShieldCheck,
          iconBg: "bg-[#0066CC] text-white",
          title: "Écosystème vérifié",
          subtitle: "Profils & recruteurs validés",
        },
        {
          icon: Award,
          iconBg: "bg-[#EAB308] text-slate-950",
          title: "Référentiel ESCO",
          subtitle: "Compétences normées Europe",
        },
        {
          icon: Globe2,
          iconBg: "bg-[#C8102E] text-white",
          title: "Réseau international",
          subtitle: "Diaspora, RDC & étranger",
        },
      ];

  return (
    <main className="overflow-x-clip bg-background">
      {/* 1. Hero : lumineux, structuré, contraste net */}
      <section className="relative bg-linear-to-b from-[#0066CC]/12 via-background to-background">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24">
          <div className="space-y-7 lg:col-span-6">
            <Badge className="rounded-full bg-[#C8102E] px-3.5 py-1 text-xs font-semibold tracking-wide text-white uppercase shadow-sm shadow-[#C8102E]/25">
              {t.hero.badge}
            </Badge>

            <h1 className="text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.3rem]">
              {t.hero.titleStart}
              <span className="text-[#0066CC]">{t.hero.titleHighlight}</span>.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t.hero.subtitle}
            </p>

                        <div className="flex flex-wrap gap-3.5 pt-1">
              <Link
                href="/connexion"
                className="group inline-flex h-11 items-center justify-center rounded-xl bg-[#0066CC] px-6 text-sm font-semibold text-white shadow-md shadow-[#0066CC]/30 transition-all hover:bg-[#0052A3] hover:shadow-lg"
              >
                {t.hero.ctaJoin}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/recruteurs"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-[#0066CC]/50 bg-transparent px-6 text-sm font-semibold text-[#0066CC] transition-colors hover:bg-[#0066CC] hover:text-white dark:border-sky-400/50 dark:text-sky-300 dark:hover:bg-sky-400 dark:hover:text-slate-950"
              >
                {t.hero.ctaRecruiters}
              </Link>
            </div>


            <div className="flex flex-wrap gap-x-6 gap-y-2.5 pt-2 text-xs font-medium text-foreground/80 sm:text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0066CC]" />
                <span>{t.hero.check1}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C8102E] dark:text-rose-400" />
                <span>{t.hero.check2}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#EAB308]" />
                <span>{t.hero.check3}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border-2 border-[#0B2545]/15 bg-[#0B2545] shadow-2xl shadow-[#0B2545]/20 dark:border-white/15 dark:shadow-black/50">
              <Image
                src="/hero-badoc.jpeg"
                alt="BADOC Diaspora"
                width={1200}
                height={900}
                priority
                className="h-[320px] w-full object-cover sm:h-[380px]"
              />
              {/* Bandeau net en lisière de la photo */}
              <div className="border-t-2 border-[#EAB308] bg-[#0B2545] px-6 py-4 text-white">
                <p className="text-[11px] font-bold tracking-wider text-[#EAB308] uppercase">
                  {t.hero.photoTag}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-white/95">
                  {t.hero.photoCaption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bandeau de confiance pleine largeur : Bleu profond BADOC */}
      <section className="relative bg-[#0B2545] text-white">
        {/* Fine ligne tricolore BADOC */}
        <div className="grid h-1 w-full grid-cols-3">
          <div className="bg-[#0066CC]" />
          <div className="bg-[#EAB308]" />
          <div className="bg-[#C8102E]" />
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6">
          {trustHighlights.map((item) => {
            const Icon = item.icon;
            const isEsco = item.title.toLowerCase().includes("esco");

            const content = (
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl shadow-md ${item.iconBg}`}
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
      </section>

      {/* 2. Offres récentes (gauche) & Profil validé (droite) : fond ardoise contrasté */}
      <section className="bg-slate-100 py-20 dark:bg-slate-900/70">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
          <div className="space-y-3 text-center">
            <Badge className="rounded-full bg-[#EAB308] px-3.5 py-1 font-semibold text-slate-950 shadow-sm">
              {isEn ? "Platform preview" : "Aperçu de la plateforme"}
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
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

          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* Colonne gauche : Offres récentes */}
            <div className="space-y-3.5 lg:col-span-5">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-xs font-bold tracking-wider text-foreground/70 uppercase">
                  {isEn ? "Recent jobs" : "Offres récentes"}
                </h3>
                <Link
                  href="/offres"
                  className="group inline-flex items-center gap-1 text-xs font-bold text-[#0066CC] hover:underline dark:text-sky-400"
                >
                  {isEn ? "View all & apply" : "Voir & postuler"}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>

              {recentOffers.length > 0 ? (
                recentOffers.map((offer, index) => (
                                    <Link key={offer.id} href="/offres" className="block">
                    <Card
                      className={`rounded-2xl border border-border/80 border-l-4 bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${
                        index % 2 === 0
                          ? "border-l-[#0066CC]"
                          : "border-l-[#C8102E]"
                      }`}
                    >
                      <CardContent className="flex flex-row items-start justify-between gap-3 p-5">
                        <div className="space-y-1">
                          <p
                            className={`text-xs font-semibold ${
                              index % 2 === 0
                                ? "text-[#0066CC] dark:text-sky-400"
                                : "text-[#C8102E] dark:text-rose-400"
                            }`}
                          >
                            {offer.location} · {offer.contract_type}
                          </p>
                          <p className="text-sm font-bold">{offer.title}</p>
                          <p className="text-xs text-muted-foreground">
                            {offer.company_name}
                          </p>
                        </div>
                        <Badge className="shrink-0 rounded-full bg-[#EAB308] font-semibold text-slate-950">
                          {isEn ? "Open" : "Ouverte"}
                        </Badge>
                      </CardContent>
                    </Card>
                  </Link>

                ))
              ) : (
                <>
                  <Card className="rounded-2xl border border-border/80 border-l-4 border-l-[#0066CC] bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                    <CardContent className="flex items-start justify-between gap-3 p-5">
                      <div className="space-y-1">
                        <p className="text-xs font-semibold text-[#0066CC] dark:text-sky-400">
                          {isEn
                            ? "Bukavu, South Kivu · Full-time"
                            : "Bukavu, Sud-Kivu · CDI"}
                        </p>
                        <p className="text-sm font-bold">
                          Data Analyst Junior
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Banque de l&apos;Est
                        </p>
                      </div>
                      <Badge className="shrink-0 rounded-full bg-[#EAB308] font-semibold text-slate-950">
                        92 %
                      </Badge>
                    </CardContent>
                  </Card>

                  <Card className="rounded-2xl border border-border/80 border-l-4 border-l-[#C8102E] bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                    <CardContent className="flex items-start justify-between gap-3 p-5">
                      <div className="space-y-1">
                        <p className="text-xs font-semibold text-[#C8102E] dark:text-rose-400">
                          {isEn
                            ? "Uvira · Mission / Full-time"
                            : "Uvira · Mission / Temps plein"}
                        </p>
                        <p className="text-sm font-bold">
                          {isEn
                            ? "Digital Communications Officer"
                            : "Chargé de Communication Digitale"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          ONG Horizon Afrique
                        </p>
                      </div>
                      <Badge className="shrink-0 rounded-full bg-[#0066CC] text-white">
                        88 %
                      </Badge>
                    </CardContent>
                  </Card>

                  <Card className="rounded-2xl border border-border/80 border-l-4 border-l-[#EAB308] bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                    <CardContent className="flex items-start justify-between gap-3 p-5">
                      <div className="space-y-1">
                        <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                          {isEn ? "Goma · Hybrid" : "Goma · Hybride"}
                        </p>
                        <p className="text-sm font-bold">
                          {isEn
                            ? "Frontend Web Developer"
                            : "Développeur Web Frontend"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Agence Digitale Kivu
                        </p>
                      </div>
                      <Badge className="shrink-0 rounded-full bg-[#C8102E] text-white">
                        85 %
                      </Badge>
                    </CardContent>
                  </Card>
                </>
              )}
            </div>

            {/* Colonne droite : Profil validé */}
            <div className="space-y-3.5 lg:col-span-7">
              <h3 className="px-1 text-xs font-bold tracking-wider text-foreground/70 uppercase">
                {isEn
                  ? "Verified profile sample"
                  : "Exemple de profil validé"}
              </h3>
              <div className="rounded-2xl shadow-md">
                <ProfilePreviewCard profile={demoProfile} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Nos Services RH : cartes blanches nettes avec icônes pleines */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
          <div className="max-w-2xl space-y-3">
            <Badge className="rounded-full bg-[#0066CC] px-3.5 py-1 font-semibold text-white shadow-sm">
              {isEn ? "Our Services" : "Nos Services"}
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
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
                <Card
                  key={service.title}
                  className={`rounded-2xl border border-border/80 border-t-4 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${service.topBorderClass}`}
                >
                  <CardHeader className="space-y-4 pb-2">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${service.iconClass}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-base font-bold">
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Témoignages : section de contraste bleu profond */}
      <section className="bg-[#0B2545] py-20 text-white">
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
          <div className="max-w-2xl space-y-3">
            <Badge className="rounded-full bg-[#C8102E] px-3.5 py-1 font-semibold text-white shadow-sm">
              {isEn ? "Testimonials" : "Témoignages"}
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {isEn ? "They trust BADOC" : "Ils font confiance à BADOC"}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <Card
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/8 text-white shadow-lg backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:bg-white/12"
              >
                <CardContent className="space-y-4 pt-6">
                  <Quote className="h-7 w-7 text-[#EAB308]" />
                  <p className="text-sm leading-relaxed text-blue-50/90">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </CardContent>
                <CardHeader className="flex flex-row items-center gap-3.5 space-y-0 pt-2">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xs font-bold shadow-md ${item.avatarClass}`}
                  >
                    {item.initials}
                  </div>
                  <div>
                    <CardTitle className="text-sm font-bold text-white">
                      {item.name}
                    </CardTitle>
                    <p className="text-xs text-blue-100/75">{item.role}</p>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bandeau d'appel à l'action final */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border-t-4 border-t-[#EAB308] bg-linear-to-br from-[#0052A3] via-[#0066CC] to-[#0B2545] px-6 py-14 text-center text-white shadow-2xl shadow-[#0066CC]/25 sm:px-12">
          <div className="mx-auto max-w-2xl space-y-5">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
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
                className="group inline-flex h-11 items-center justify-center rounded-xl bg-[#EAB308] px-6 text-sm font-bold text-slate-950 shadow-md transition-colors hover:bg-amber-400"
              >
                {isEn ? "Create my free account" : "Créer mon compte gratuit"}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/offres"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-white/40 bg-white/10 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/20"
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
