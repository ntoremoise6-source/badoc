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
      iconClass: "bg-[#0066CC]/10 text-[#0066CC] ring-[#0066CC]/15",
      title: "Gestion des talents",
      description:
        "Solutions cloud pour structurer, valoriser et suivre les compétences des professionnels de la diaspora.",
    },
    {
      icon: Briefcase,
      iconClass: "bg-[#C8102E]/10 text-[#C8102E] ring-[#C8102E]/15",
      title: "Recrutement et placement",
      description:
        "Mise en relation directe entre les meilleurs profils congolais et les recruteurs locaux ou internationaux.",
    },
    {
      icon: GraduationCap,
      iconClass:
        "bg-[#EAB308]/15 text-amber-700 ring-[#EAB308]/25 dark:text-amber-300",
      title: "Formation et développement",
      description:
        "Programmes de montée en compétences et certification continue pour renforcer l'employabilité.",
    },
    {
      icon: Compass,
      iconClass: "bg-[#0066CC]/10 text-[#0066CC] ring-[#0066CC]/15",
      title: "Conseils RH",
      description:
        "Accompagnement stratégique en ressources humaines pour optimiser l'intégration et la rétention des talents.",
    },
    {
      icon: Globe2,
      iconClass: "bg-[#C8102E]/10 text-[#C8102E] ring-[#C8102E]/15",
      title: "Mobilité internationale",
      description:
        "Facilitation du retour de compétences et des missions hybrides entre l'Europe, l'Amérique et la RDC.",
    },
    {
      icon: Building2,
      iconClass:
        "bg-[#EAB308]/15 text-amber-700 ring-[#EAB308]/25 dark:text-amber-300",
      title: "Support aux entreprises",
      description:
        "Assistance technique et opérationnelle pour les organisations souhaitant collaborer avec la diaspora.",
    },
  ],
  en: [
    {
      icon: Users,
      iconClass: "bg-[#0066CC]/10 text-[#0066CC] ring-[#0066CC]/15",
      title: "Talent Management",
      description:
        "Cloud solutions to structure, showcase, and track the skills of Congolese diaspora professionals.",
    },
    {
      icon: Briefcase,
      iconClass: "bg-[#C8102E]/10 text-[#C8102E] ring-[#C8102E]/15",
      title: "Recruitment & Placement",
      description:
        "Direct connection between top Congolese talent and local or international recruiters.",
    },
    {
      icon: GraduationCap,
      iconClass:
        "bg-[#EAB308]/15 text-amber-700 ring-[#EAB308]/25 dark:text-amber-300",
      title: "Training & Development",
      description:
        "Upskilling programs and continuous certification to strengthen long-term employability.",
    },
    {
      icon: Compass,
      iconClass: "bg-[#0066CC]/10 text-[#0066CC] ring-[#0066CC]/15",
      title: "HR Advisory",
      description:
        "Strategic human resources support to optimize onboarding and talent retention.",
    },
    {
      icon: Globe2,
      iconClass: "bg-[#C8102E]/10 text-[#C8102E] ring-[#C8102E]/15",
      title: "International Mobility",
      description:
        "Facilitating skills return and hybrid missions between Europe, North America, and the DRC.",
    },
    {
      icon: Building2,
      iconClass:
        "bg-[#EAB308]/15 text-amber-700 ring-[#EAB308]/25 dark:text-amber-300",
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
          avatarClass: "bg-[#0066CC]/15 text-[#0066CC]",
          name: "Mireille K.",
          role: "Project Management Consultant",
          quote:
            "Thanks to BADOC, I structured my background to European standards and landed a consulting mission in Kinshasa.",
        },
        {
          initials: "JM",
          avatarClass: "bg-[#C8102E]/15 text-[#C8102E] dark:text-rose-400",
          name: "Jean-Claude M.",
          role: "Web Developer",
          quote:
            "The platform allowed me to highlight my technical skills anonymously before connecting with serious agencies.",
        },
        {
          initials: "AN",
          avatarClass:
            "bg-[#EAB308]/20 text-amber-800 dark:text-amber-300",
          name: "Aline N.",
          role: "Communications Manager",
          quote:
            "An essential bridge between expertise gained abroad and the real needs of organizations on the ground.",
        },
      ]
    : [
        {
          initials: "MK",
          avatarClass: "bg-[#0066CC]/15 text-[#0066CC]",
          name: "Mireille K.",
          role: "Consultante en Gestion de Projet",
          quote:
            "Grâce à BADOC, j'ai pu structurer mon parcours selon les standards européens et décrocher une mission de conseil à Kinshasa.",
        },
        {
          initials: "JM",
          avatarClass: "bg-[#C8102E]/15 text-[#C8102E] dark:text-rose-400",
          name: "Jean-Claude M.",
          role: "Développeur Web",
          quote:
            "La plateforme m'a permis de mettre mes compétences techniques en avant de façon anonymisée avant d'entrer en contact avec des agences sérieuses.",
        },
        {
          initials: "AN",
          avatarClass:
            "bg-[#EAB308]/20 text-amber-800 dark:text-amber-300",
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
          color: "text-[#0066CC]",
          title: "Verified ecosystem",
          subtitle: "Profiles & recruiters reviewed",
        },
        {
          icon: Award,
          color: "text-[#EAB308]",
          title: "ESCO standard",
          subtitle: "Internationally mapped skills",
        },
        {
          icon: Globe2,
          color: "text-[#C8102E] dark:text-rose-400",
          title: "Global network",
          subtitle: "Diaspora, DRC & international",
        },
      ]
    : [
        {
          icon: ShieldCheck,
          color: "text-[#0066CC]",
          title: "Écosystème vérifié",
          subtitle: "Profils & recruteurs validés",
        },
        {
          icon: Award,
          color: "text-[#EAB308]",
          title: "Référentiel ESCO",
          subtitle: "Compétences normées Europe",
        },
        {
          icon: Globe2,
          color: "text-[#C8102E] dark:text-rose-400",
          title: "Réseau international",
          subtitle: "Diaspora, RDC & étranger",
        },
      ];

  return (
    <main className="overflow-x-clip bg-background">
      {/* 1. Hero : lumineux, aéré et accueillant */}
      <section className="relative bg-linear-to-b from-[#0066CC]/8 via-background to-background">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24">
          <div className="space-y-7 lg:col-span-6">
            <Badge
              variant="outline"
              className="rounded-full border-[#C8102E]/25 bg-[#C8102E]/8 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#C8102E] uppercase dark:text-rose-400"
            >
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#C8102E]" />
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
                className={buttonVariants({
                  size: "lg",
                  className:
                    "group rounded-xl bg-[#0066CC] px-6 text-white shadow-md shadow-[#0066CC]/20 transition-all hover:bg-[#0052A3] hover:shadow-lg hover:shadow-[#0066CC]/25",
                })}
              >
                {t.hero.ctaJoin}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/recruteurs"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className:
                    "rounded-xl px-6 transition-colors hover:border-[#0066CC]/40 hover:bg-[#0066CC]/5",
                })}
              >
                {t.hero.ctaRecruiters}
              </Link>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2.5 pt-2 text-xs text-muted-foreground sm:text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0066CC]" />
                <span>{t.hero.check1}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0066CC]" />
                <span>{t.hero.check2}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0066CC]" />
                <span>{t.hero.check3}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-border/50 bg-slate-950 shadow-2xl shadow-black/10 dark:shadow-black/40">
              <Image
                src="/hero-badoc.jpeg"
                alt="BADOC Diaspora"
                width={1200}
                height={900}
                priority
                className="h-[320px] w-full object-cover sm:h-[380px]"
              />
              {/* Bandeau net en lisière de la photo */}
              <div className="border-t border-white/10 bg-slate-950 px-6 py-4 text-white">
                <p className="text-[11px] font-semibold tracking-wider text-[#EAB308] uppercase">
                  {t.hero.photoTag}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-white/90">
                  {t.hero.photoCaption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bandeau de confiance */}
      <section className="mx-auto max-w-6xl px-4 pb-10 pt-4 sm:px-6 lg:pt-6">
        <div className="grid gap-4 rounded-2xl border border-border/50 bg-muted/30 p-5 sm:grid-cols-3 sm:p-6">
                    {trustHighlights.map((item) => {
            const Icon = item.icon;
            const isEsco = item.title.toLowerCase().includes("esco");

            const content = (
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-background shadow-sm">
                  <Icon className={`h-5 w-5 ${item.color}`} />
                </div>
                <div>
                  <p className="flex items-center gap-1.5 text-sm font-semibold">
                    {item.title}
                    {isEsco && (
                      <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );

            return isEsco ? (
              <a
                key={item.title}
                href="https://esco.ec.europa.eu/fr/classification/occupation_main#overlayspin"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl p-1 -m-1 transition-colors hover:bg-background/60"
              >
                {content}
              </a>
            ) : (
              <div key={item.title}>{content}</div>
            );
          })}

        </div>
      </section>

      {/* 2. Offres récentes (gauche) & Profil validé (droite) */}
      <section className="bg-muted/20 py-20">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
          <div className="space-y-3 text-center">
            <Badge className="rounded-full bg-[#EAB308]/15 px-3.5 py-1 text-amber-800 dark:text-amber-300">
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
                <h3 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  {isEn ? "Recent jobs" : "Offres récentes"}
                </h3>
                <Link
                  href="/offres"
                  className="group inline-flex items-center gap-1 text-xs font-semibold text-[#0066CC] hover:underline"
                >
                  {isEn ? "View all & apply" : "Voir & postuler"}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>

              {recentOffers.length > 0 ? (
                recentOffers.map((offer) => (
                  <Link key={offer.id} href="/offres" className="block">
                    <Card className="rounded-2xl border-border/50 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0066CC]/40 hover:shadow-md">
                      <CardContent className="flex items-start justify-between gap-3 p-5">
                        <div className="space-y-1">
                          <p className="text-xs font-medium text-[#0066CC]">
                            {offer.location} · {offer.contract_type}
                          </p>
                          <p className="text-sm font-semibold">{offer.title}</p>
                          <p className="text-xs text-muted-foreground">
                            {offer.company_name}
                          </p>
                        </div>
                        <Badge className="shrink-0 rounded-full bg-[#EAB308]/20 text-amber-800 dark:text-amber-300">
                          {isEn ? "Open" : "Ouverte"}
                        </Badge>
                      </CardContent>
                    </Card>
                  </Link>
                ))
              ) : (
                <>
                  <Card className="rounded-2xl border-[#0066CC]/25 bg-[#0066CC]/4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                    <CardContent className="flex items-start justify-between gap-3 p-5">
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-[#0066CC]">
                          {isEn
                            ? "Bukavu, South Kivu · Full-time"
                            : "Bukavu, Sud-Kivu · CDI"}
                        </p>
                        <p className="text-sm font-semibold">
                          Data Analyst Junior
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Banque de l&apos;Est
                        </p>
                      </div>
                      <Badge className="shrink-0 rounded-full bg-[#EAB308]/20 text-amber-800 dark:text-amber-300">
                        92 %
                      </Badge>
                    </CardContent>
                  </Card>

                  <Card className="rounded-2xl border-border/50 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                    <CardContent className="flex items-start justify-between gap-3 p-5">
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-[#C8102E] dark:text-rose-400">
                          {isEn
                            ? "Uvira · Mission / Full-time"
                            : "Uvira · Mission / Temps plein"}
                        </p>
                        <p className="text-sm font-semibold">
                          {isEn
                            ? "Digital Communications Officer"
                            : "Chargé de Communication Digitale"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          ONG Horizon Afrique
                        </p>
                      </div>
                      <Badge variant="outline" className="shrink-0 rounded-full">
                        88 %
                      </Badge>
                    </CardContent>
                  </Card>

                  <Card className="rounded-2xl border-border/50 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                    <CardContent className="flex items-start justify-between gap-3 p-5">
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-[#0066CC]">
                          {isEn ? "Goma · Hybrid" : "Goma · Hybride"}
                        </p>
                        <p className="text-sm font-semibold">
                          {isEn
                            ? "Frontend Web Developer"
                            : "Développeur Web Frontend"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Agence Digitale Kivu
                        </p>
                      </div>
                      <Badge variant="outline" className="shrink-0 rounded-full">
                        85 %
                      </Badge>
                    </CardContent>
                  </Card>
                </>
              )}
            </div>

            {/* Colonne droite : Profil validé */}
            <div className="space-y-3.5 lg:col-span-7">
              <h3 className="px-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                {isEn
                  ? "Verified profile sample"
                  : "Exemple de profil validé"}
              </h3>
              <div className="rounded-2xl shadow-sm">
                <ProfilePreviewCard profile={demoProfile} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Nos Services RH */}
      <section className="mx-auto max-w-6xl space-y-12 px-4 py-20 sm:px-6">
        <div className="max-w-2xl space-y-3">
          <Badge
            variant="outline"
            className="rounded-full border-[#0066CC]/25 bg-[#0066CC]/8 px-3.5 py-1 text-[#0066CC]"
          >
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
                className="rounded-2xl border-border/50 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0066CC]/30 hover:shadow-lg"
              >
                <CardHeader className="space-y-4 pb-2">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ring-1 ${service.iconClass}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-base">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 4. Témoignages */}
      <section className="bg-muted/25 py-20">
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
          <div className="max-w-2xl space-y-3">
            <Badge className="rounded-full bg-[#C8102E]/10 px-3.5 py-1 text-[#C8102E] dark:text-rose-400">
              {isEn ? "Testimonials" : "Témoignages"}
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {isEn ? "They trust BADOC" : "Ils font confiance à BADOC"}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <Card
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border-border/50 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <CardContent className="space-y-4 pt-6">
                  <Quote className="h-6 w-6 text-[#EAB308]/80" />
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </CardContent>
                <CardHeader className="flex flex-row items-center gap-3 space-y-0 pt-2">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${item.avatarClass}`}
                  >
                    {item.initials}
                  </div>
                  <div>
                    <CardTitle className="text-sm font-semibold">
                      {item.name}
                    </CardTitle>
                    <p className="text-xs text-muted-foreground">{item.role}</p>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bandeau d'appel à l'action final */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#0066CC] to-[#004A99] px-6 py-14 text-center text-white shadow-xl shadow-[#0066CC]/20 sm:px-12">
          <div className="mx-auto max-w-2xl space-y-5">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {isEn
                ? "Ready to activate the synergy of skills?"
                : "Prêt à activer la synergie des compétences ?"}
            </h2>
            <p className="text-sm leading-relaxed text-white/85 sm:text-base">
              {isEn
                ? "Create your free talent profile in minutes or apply as a verified recruiter to publish jobs and reach diaspora experts."
                : "Créez gratuitement votre profil talent en quelques minutes ou rejoignez-nous comme recruteur vérifié pour publier vos offres."}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <Link
                href="/connexion"
                className={buttonVariants({
                  size: "lg",
                  className:
                    "group rounded-xl bg-white px-6 text-[#0066CC] shadow-sm hover:bg-white/90",
                })}
              >
                {isEn ? "Create my free account" : "Créer mon compte gratuit"}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/offres"
                className={buttonVariants({
                  size: "lg",
                  variant: "outline",
                  className:
                    "rounded-xl border-white/35 bg-white/10 px-6 text-white hover:bg-white/20 hover:text-white",
                })}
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
