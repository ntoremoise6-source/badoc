"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  Globe2,
  GraduationCap,
  Quote,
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
      color: "text-[#0066CC] bg-[#0066CC]/10",
      title: "Gestion des talents",
      description:
        "Solutions cloud pour structurer, valoriser et suivre les compétences des professionnels de la diaspora.",
    },
    {
      icon: Briefcase,
      color: "text-[#C8102E] bg-[#C8102E]/10",
      title: "Recrutement et placement",
      description:
        "Mise en relation directe entre les meilleurs profils congolais et les recruteurs locaux ou internationaux.",
    },
    {
      icon: GraduationCap,
      color: "text-amber-700 bg-[#EAB308]/15 dark:text-amber-300",
      title: "Formation et développement",
      description:
        "Programmes de montée en compétences et certification continue pour renforcer l'employabilité.",
    },
    {
      icon: Compass,
      color: "text-[#0066CC] bg-[#0066CC]/10",
      title: "Conseils RH",
      description:
        "Accompagnement stratégique en ressources humaines pour optimiser l'intégration et la rétention des talents.",
    },
    {
      icon: Globe2,
      color: "text-[#C8102E] bg-[#C8102E]/10",
      title: "Mobilité internationale",
      description:
        "Facilitation du retour de compétences et des missions hybrides entre l'Europe, l'Amérique et la RDC.",
    },
    {
      icon: Building2,
      color: "text-amber-700 bg-[#EAB308]/15 dark:text-amber-300",
      title: "Support aux entreprises",
      description:
        "Assistance technique et opérationnelle pour les organisations souhaitant collaborer avec la diaspora.",
    },
  ],
  en: [
    {
      icon: Users,
      color: "text-[#0066CC] bg-[#0066CC]/10",
      title: "Talent Management",
      description:
        "Cloud solutions to structure, showcase, and track the skills of Congolese diaspora professionals.",
    },
    {
      icon: Briefcase,
      color: "text-[#C8102E] bg-[#C8102E]/10",
      title: "Recruitment & Placement",
      description:
        "Direct connection between top Congolese talent and local or international recruiters.",
    },
    {
      icon: GraduationCap,
      color: "text-amber-700 bg-[#EAB308]/15 dark:text-amber-300",
      title: "Training & Development",
      description:
        "Upskilling programs and continuous certification to strengthen long-term employability.",
    },
    {
      icon: Compass,
      color: "text-[#0066CC] bg-[#0066CC]/10",
      title: "HR Advisory",
      description:
        "Strategic human resources support to optimize onboarding and talent retention.",
    },
    {
      icon: Globe2,
      color: "text-[#C8102E] bg-[#C8102E]/10",
      title: "International Mobility",
      description:
        "Facilitating skills return and hybrid missions between Europe, North America, and the DRC.",
    },
    {
      icon: Building2,
      color: "text-amber-700 bg-[#EAB308]/15 dark:text-amber-300",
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

  return (
    <main className="bg-background">
      {/* 1. Hero */}
      <section className="border-b bg-linear-to-b from-[#0066CC]/10 via-background to-background">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20">
          <div className="space-y-6 lg:col-span-6">
            <Badge
              variant="outline"
              className="border-[#C8102E]/30 bg-[#C8102E]/10 px-3 py-1 text-xs font-semibold tracking-wide text-[#C8102E] uppercase dark:text-rose-400"
            >
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#C8102E]" />
              {t.hero.badge}
            </Badge>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              {t.hero.titleStart}
              <span className="text-[#0066CC]">{t.hero.titleHighlight}</span>.
            </h1>

            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/connexion"
                className={buttonVariants({
                  size: "lg",
                  className: "bg-[#0066CC] text-white hover:bg-[#0052A3]",
                })}
              >
                {t.hero.ctaJoin}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="/recruteurs"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                })}
              >
                {t.hero.ctaRecruiters}
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-muted-foreground sm:text-sm">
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

          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border bg-muted shadow-xl">
              <Image
                src="/hero-badoc.jpeg"
                alt="BADOC Diaspora"
                width={1200}
                height={900}
                priority
                className="h-[340px] w-full object-cover sm:h-[420px]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 via-black/30 to-transparent p-5 text-white">
                <p className="text-xs font-semibold tracking-wide text-[#EAB308] uppercase">
                  {t.hero.photoTag}
                </p>
                <p className="mt-1 text-sm text-white/90">
                  {t.hero.photoCaption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Offres récentes (gauche) & Profil validé (droite) */}
      <section className="border-b bg-muted/20 py-14">
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
          <div className="space-y-2 text-center">
            <Badge className="bg-[#EAB308]/15 text-amber-800 dark:text-amber-300">
              {isEn ? "Platform preview" : "Aperçu de la plateforme"}
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {isEn
                ? "Recent opportunities & structured profiles"
                : "Offres récentes & profils structurés"}
            </h2>
            <p className="mx-auto max-w-2xl text-sm text-muted-foreground sm:text-base">
              {isEn
                ? "Explore opportunities posted on the network and how each skill is highlighted for recruiters."
                : "Découvrez les opportunités publiées sur le réseau et la façon dont chaque compétence est valorisée auprès des recruteurs."}
            </p>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* Colonne gauche : Offres récentes */}
            <div className="space-y-3 lg:col-span-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
                  {isEn ? "Recent jobs" : "Offres récentes"}
                </h3>
                <Link
                  href="/offres"
                  className="text-xs font-medium text-[#0066CC] hover:underline"
                >
                  {isEn ? "View all & apply →" : "Voir & postuler →"}
                </Link>
              </div>

              {recentOffers.length > 0 ? (
                recentOffers.map((offer) => (
                  <Link key={offer.id} href="/offres" className="block">
                    <Card className="border-border/70 transition-colors hover:border-[#0066CC]/40">
                      <CardContent className="flex items-start justify-between gap-3 p-4">
                        <div className="space-y-1">
                          <p className="text-xs font-medium text-[#0066CC]">
                            {offer.location} · {offer.contract_type}
                          </p>
                          <p className="text-sm font-semibold">{offer.title}</p>
                          <p className="text-xs text-muted-foreground">
                            {offer.company_name}
                          </p>
                        </div>
                        <Badge className="shrink-0 bg-[#EAB308]/20 text-amber-800 dark:text-amber-300">
                          {isEn ? "Open" : "Ouverte"}
                        </Badge>
                      </CardContent>
                    </Card>
                  </Link>
                ))
              ) : (
                <>
                  <Card className="border-[#0066CC]/30 bg-[#0066CC]/5">
                    <CardContent className="flex items-start justify-between gap-3 p-4">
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
                      <Badge className="shrink-0 bg-[#EAB308]/20 text-amber-800 dark:text-amber-300">
                        92 %
                      </Badge>
                    </CardContent>
                  </Card>

                  <Card className="border-border/70">
                    <CardContent className="flex items-start justify-between gap-3 p-4">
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
                      <Badge variant="outline" className="shrink-0">
                        88 %
                      </Badge>
                    </CardContent>
                  </Card>

                  <Card className="border-border/70">
                    <CardContent className="flex items-start justify-between gap-3 p-4">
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
                      <Badge variant="outline" className="shrink-0">
                        85 %
                      </Badge>
                    </CardContent>
                  </Card>
                </>
              )}
            </div>

            {/* Colonne droite : Profil validé */}
            <div className="space-y-3 lg:col-span-7">
              <h3 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
                {isEn
                  ? "Verified profile sample"
                  : "Exemple de profil validé"}
              </h3>
              <ProfilePreviewCard profile={demoProfile} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Nos Services RH */}
      <section className="mx-auto max-w-6xl space-y-10 px-4 py-16 sm:px-6">
        <div className="max-w-2xl space-y-2">
          <Badge
            variant="outline"
            className="border-[#0066CC]/30 bg-[#0066CC]/10 text-[#0066CC]"
          >
            {isEn ? "Our Services" : "Nos Services"}
          </Badge>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {isEn
              ? "HR solutions tailored to the diaspora and companies"
              : "Des solutions RH adaptées à la diaspora et aux entreprises"}
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            {isEn
              ? "Six support pillars to facilitate integration, placement, and professional growth."
              : "Six piliers d'accompagnement pour faciliter l'intégration, le placement et le développement professionnel."}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card key={service.title} className="border-border/70">
                <CardHeader className="flex flex-row items-start gap-3 space-y-0 pb-2">
                  <div className={`rounded-lg p-2.5 ${service.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="pt-1 text-base">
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
      </section>

      {/* 4. Témoignages */}
      <section className="border-t bg-muted/25 py-16">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
          <div className="max-w-2xl space-y-2">
            <Badge className="bg-[#C8102E]/10 text-[#C8102E] dark:text-rose-400">
              {isEn ? "Testimonials" : "Témoignages"}
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {isEn ? "They trust BADOC" : "Ils font confiance à BADOC"}
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <Card className="flex flex-col justify-between">
              <CardContent className="space-y-4 pt-6">
                <Quote className="h-5 w-5 text-[#EAB308]" />
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {isEn
                    ? "Thanks to BADOC, I structured my background to European standards and landed a consulting mission in Kinshasa."
                    : "Grâce à BADOC, j'ai pu structurer mon parcours selon les standards européens et décrocher une mission de conseil à Kinshasa."}
                </p>
              </CardContent>
              <CardHeader className="pt-0">
                <CardTitle className="text-sm font-semibold">
                  Mireille K.
                </CardTitle>
                <p className="text-xs text-muted-foreground">
                  {isEn
                    ? "Project Management Consultant"
                    : "Consultante en Gestion de Projet"}
                </p>
              </CardHeader>
            </Card>

            <Card className="flex flex-col justify-between">
              <CardContent className="space-y-4 pt-6">
                <Quote className="h-5 w-5 text-[#EAB308]" />
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {isEn
                    ? "The platform allowed me to highlight my technical skills anonymously before connecting with serious agencies."
                    : "La plateforme m'a permis de mettre mes compétences techniques en avant de façon anonymisée avant d'entrer en contact avec des agences sérieuses."}
                </p>
              </CardContent>
              <CardHeader className="pt-0">
                <CardTitle className="text-sm font-semibold">
                  Jean-Claude M.
                </CardTitle>
                <p className="text-xs text-muted-foreground">
                  {isEn ? "Web Developer" : "Développeur Web"}
                </p>
              </CardHeader>
            </Card>

            <Card className="flex flex-col justify-between">
              <CardContent className="space-y-4 pt-6">
                <Quote className="h-5 w-5 text-[#EAB308]" />
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {isEn
                    ? "An essential bridge between expertise gained abroad and the real needs of organizations on the ground."
                    : "Un outil indispensable pour faire le pont entre l'expertise acquise à l'étranger et les besoins réels des organisations sur le terrain."}
                </p>
              </CardContent>
              <CardHeader className="pt-0">
                <CardTitle className="text-sm font-semibold">
                  Aline N.
                </CardTitle>
                <p className="text-xs text-muted-foreground">
                  {isEn ? "Communications Manager" : "Responsable Communication"}
                </p>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}
