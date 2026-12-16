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
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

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
          color: "text-[#0066CC] bg-[#0066CC]/10",
          title: "Qualified diaspora talent pool",
          description:
            "Access engineers, analysts, project managers, and senior executives based in Europe, North America, and Africa.",
        },
        {
          icon: ShieldCheck,
          color: "text-[#C8102E] bg-[#C8102E]/10",
          title: "Verified skills & degrees",
          description:
            "Profiles follow the European ESCO framework with private document verification for reliable shortlisting.",
        },
        {
          icon: Sparkles,
          color: "text-amber-700 bg-[#EAB308]/15 dark:text-amber-300",
          title: "Direct and secure outreach",
          description:
            "Contact any talent in one click: they receive your message by email and in their BADOC member space.",
        },
        {
          icon: Globe2,
          color: "text-[#0066CC] bg-[#0066CC]/10",
          title: "Mobility & skills return",
          description:
            "Quickly identify professionals ready for on-site missions (Kinshasa, Bukavu, Goma, Lubumbashi) or remote collaboration.",
        },
      ]
    : [
        {
          icon: Award,
          color: "text-[#0066CC] bg-[#0066CC]/10",
          title: "Vivier qualifié de la diaspora",
          description:
            "Accédez à des ingénieurs, analystes, gestionnaires de projets et cadres expérimentés basés en Europe, en Amérique du Nord et en Afrique.",
        },
        {
          icon: ShieldCheck,
          color: "text-[#C8102E] bg-[#C8102E]/10",
          title: "Compétences & diplômes vérifiés",
          description:
            "Les profils s'appuient sur le référentiel européen ESCO et une vérification documentaire privée pour fiabiliser vos présélections.",
        },
        {
          icon: Sparkles,
          color: "text-amber-700 bg-[#EAB308]/15 dark:text-amber-300",
          title: "Prise de contact directe et sécurisée",
          description:
            "Contactez un talent en un clic sans intermédiaire : il reçoit votre message par e-mail et dans son espace membre BADOC.",
        },
        {
          icon: Globe2,
          color: "text-[#0066CC] bg-[#0066CC]/10",
          title: "Mobilité & retour de compétences",
          description:
            "Identifiez rapidement les profils prêts pour des missions sur place (Kinshasa, Bukavu, Goma, Lubumbashi) ou en collaboration à distance.",
        },
      ];

  return (
    <main className="bg-background">
      {/* En-tête & barre de recherche */}
      <section className="border-b bg-linear-to-b from-[#C8102E]/10 via-background to-background">
        <div className="mx-auto max-w-5xl space-y-5 px-4 py-14 sm:px-6">
          <Badge className="bg-[#EAB308]/15 text-amber-800 dark:text-amber-300">
            {isEn ? "Recruiter Space" : "Espace Recruteurs"}
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {isEn
              ? "Search verified skills"
              : "Rechercher des compétences vérifiées"}
          </h1>
          <p className="max-w-2xl text-muted-foreground">
            {isEn
              ? "Browse profiles published by diaspora professionals and directly contact the right talent for your projects."
              : "Explorez les profils publiés par les professionnels de la diaspora et contactez directement les talents adaptés à vos besoins."}
          </p>

          <form method="GET" className="flex max-w-xl gap-2 pt-2">
            <Input
              name="q"
              defaultValue={keyword}
              placeholder={
                isEn
                  ? "Role or city (e.g. civil engineer, Brussels, Bukavu...)"
                  : "Métier ou ville (ex: génie civil, Bruxelles, Bukavu...)"
              }
            />
            <Button
              type="submit"
              className="bg-[#0066CC] text-white hover:bg-[#0052A3]"
            >
              <Search className="mr-2 h-4 w-4" />
              {isEn ? "Search" : "Rechercher"}
            </Button>
          </form>
        </div>
      </section>

      {/* Résultats de recherche */}
      <section className="mx-auto max-w-5xl space-y-6 px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">
              {talentList.length}
            </span>{" "}
            {isEn ? "available profile(s)" : "profil(s) disponible(s)"}
            {keyword ? (isEn ? ` for “${keyword}”` : ` pour « ${keyword} »`) : ""}
          </p>
          {keyword && (
            <Link
              href="/recruteurs"
              className={buttonVariants({ variant: "ghost", size: "sm" })}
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
          <Card className="border-dashed">
            <CardContent className="py-10 text-center text-sm text-muted-foreground">
              {isEn
                ? "No published profile matches your search yet."
                : "Aucun profil publié ne correspond à votre recherche pour le moment."}
            </CardContent>
          </Card>
        )}
      </section>

      {/* Section : Pourquoi recruter avec BADOC ? */}
      <section className="border-t bg-muted/25 py-14">
        <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6">
          <div className="max-w-2xl space-y-2">
            <Badge
              variant="outline"
              className="border-[#0066CC]/30 bg-[#0066CC]/10 text-[#0066CC]"
            >
              {isEn ? "Why choose BADOC?" : "Pourquoi choisir BADOC ?"}
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {isEn
                ? "Hire faster through the synergy of skills"
                : "Recrutez plus vite grâce à la synergie des compétences"}
            </h2>
            <p className="text-sm text-muted-foreground sm:text-base">
              {isEn
                ? "BADOC supports companies, NGOs, and public institutions in identifying rare talent across the diaspora."
                : "BADOC accompagne les entreprises, ONG et institutions publiques dans l'identification de profils rares issus de la diaspora."}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {reasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <Card key={reason.title} className="border-border/70">
                  <CardHeader className="flex flex-row items-start gap-3 space-y-0 pb-2">
                    <div className={`rounded-lg p-2.5 ${reason.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="pt-1 text-base">
                      {reason.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm leading-relaxed text-muted-foreground">
                    {reason.description}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-background p-5">
            <div className="flex items-center gap-3 text-sm">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0066CC]" />
              <span>
                {isEn
                  ? "Need tailored HR support or targeted placement?"
                  : "Besoin d'un accompagnement RH sur mesure ou d'un placement ciblé ?"}
              </span>
            </div>
            <Link
              href="/comment-ca-marche"
              className={buttonVariants({
                variant: "outline",
                size: "sm",
              })}
            >
              {isEn ? "See how it works" : "Découvrir le fonctionnement"}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
