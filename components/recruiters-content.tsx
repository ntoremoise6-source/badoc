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
          iconClass: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/30",
          topBorderClass: "border-t-[#0066CC]",
          title: "Qualified diaspora talent pool",
          description:
            "Access engineers, analysts, project managers, and senior executives based in Europe, North America, and Africa.",
        },
        {
          icon: ShieldCheck,
          iconClass: "bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/30",
          topBorderClass: "border-t-[#C8102E]",
          title: "Verified skills & degrees",
          description:
            "Profiles follow the European ESCO framework with private document verification for reliable shortlisting.",
        },
        {
          icon: Sparkles,
          iconClass: "bg-[#EAB308] text-slate-950 shadow-md shadow-[#EAB308]/30",
          topBorderClass: "border-t-[#EAB308]",
          title: "Direct and secure outreach",
          description:
            "Contact any talent in one click: they receive your message by email and in their BADOC member space.",
        },
        {
          icon: Globe2,
          iconClass: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/30",
          topBorderClass: "border-t-[#0066CC]",
          title: "Mobility & skills return",
          description:
            "Quickly identify professionals ready for on-site missions (Kinshasa, Bukavu, Goma, Lubumbashi) or remote collaboration.",
        },
      ]
    : [
        {
          icon: Award,
          iconClass: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/30",
          topBorderClass: "border-t-[#0066CC]",
          title: "Vivier qualifié de la diaspora",
          description:
            "Accédez à des ingénieurs, analystes, gestionnaires de projets et cadres expérimentés basés en Europe, en Amérique du Nord et en Afrique.",
        },
        {
          icon: ShieldCheck,
          iconClass: "bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/30",
          topBorderClass: "border-t-[#C8102E]",
          title: "Compétences & diplômes vérifiés",
          description:
            "Les profils s'appuient sur le référentiel européen ESCO et une vérification documentaire privée pour fiabiliser vos présélections.",
        },
        {
          icon: Sparkles,
          iconClass: "bg-[#EAB308] text-slate-950 shadow-md shadow-[#EAB308]/30",
          topBorderClass: "border-t-[#EAB308]",
          title: "Prise de contact directe et sécurisée",
          description:
            "Contactez un talent en un clic sans intermédiaire : il reçoit votre message par e-mail et dans son espace membre BADOC.",
        },
        {
          icon: Globe2,
          iconClass: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/30",
          topBorderClass: "border-t-[#0066CC]",
          title: "Mobilité & retour de compétences",
          description:
            "Identifiez rapidement les profils prêts pour des missions sur place (Kinshasa, Bukavu, Goma, Lubumbashi) ou en collaboration à distance.",
        },
      ];

  return (
    <main className="overflow-x-clip bg-background">
      {/* En-tête & barre de recherche */}
      <section className="bg-linear-to-b from-[#C8102E]/10 via-background to-background">
        <div className="mx-auto max-w-5xl space-y-5 px-4 py-16 sm:px-6">
          <Badge className="rounded-full bg-[#EAB308] px-3.5 py-1 text-xs font-bold tracking-wide text-slate-950 uppercase shadow-sm">
            {isEn ? "Recruiter Space" : "Espace Recruteurs"}
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {isEn
              ? "Search verified skills"
              : "Rechercher des compétences vérifiées"}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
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
              className="h-11 rounded-xl border-border/80 bg-background"
            />
            <button
              type="submit"
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl bg-[#0066CC] px-6 text-sm font-semibold text-white shadow-md shadow-[#0066CC]/25 transition-colors hover:bg-[#0052A3]"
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

      {/* Résultats de recherche sur fond ardoise */}
      <section className="bg-slate-100 py-14 dark:bg-slate-900/70">
        <div className="mx-auto max-w-5xl space-y-6 px-4 sm:px-6">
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
            <Card className="rounded-2xl border-2 border-dashed border-border bg-card">
              <CardContent className="py-12 text-center text-sm text-muted-foreground">
                {isEn
                  ? "No published profile matches your search yet."
                  : "Aucun profil publié ne correspond à votre recherche pour le moment."}
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Section : Pourquoi recruter avec BADOC ? (Bleu profond) */}
      <section className="bg-[#0B2545] py-16 text-white">
        <div className="mx-auto max-w-5xl space-y-10 px-4 sm:px-6">
          <div className="max-w-2xl space-y-3">
            <Badge className="rounded-full bg-[#0066CC] px-3.5 py-1 text-xs font-semibold text-white shadow-sm">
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
                <Card
                  key={reason.title}
                  className={`rounded-2xl border border-white/15 border-t-4 bg-white/8 text-white shadow-lg backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:bg-white/12 ${reason.topBorderClass}`}
                >
                  <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-2">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${reason.iconClass}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="pt-2 text-base font-bold text-white">
                      {reason.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm leading-relaxed text-blue-100/85">
                    {reason.description}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/8 p-5">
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
              className="inline-flex h-10 items-center justify-center rounded-xl bg-[#EAB308] px-5 text-sm font-bold text-slate-950 shadow-sm transition-colors hover:bg-amber-400"
            >
              {isEn ? "See how it works" : "Découvrir le fonctionnement"}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
