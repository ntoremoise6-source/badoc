"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Briefcase,
  Calendar,
  GraduationCap,
  Languages,
  MapPin,
  Plane,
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

type ExperienceItem = {
  title?: string;
  organization?: string;
  period?: string;
};

type EducationItem = {
  degree?: string;
  institution?: string;
  period?: string;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function RecruiterCvDetail({ cv }: { cv: any }) {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const experiences = ((cv.experiences ?? []) as ExperienceItem[]).filter(
    (item) => item.title || item.organization
  );
  const educations = ((cv.educations ?? []) as EducationItem[]).filter(
    (item) => item.degree || item.institution
  );
  const skills = (cv.skills ?? []) as string[];
  const languages = (cv.languages ?? []) as string[];

  return (
    <main className="overflow-x-clip bg-slate-100 dark:bg-slate-900/70">
      {/* En-tête du CV : bandeau bleu profond */}
      <section className="bg-[#0B2545] py-12 text-white">
        <div className="mx-auto max-w-5xl space-y-5 px-4 sm:px-6">
          <Link
            href="/recruteurs"
            className="inline-flex h-9 items-center rounded-lg px-2.5 text-sm font-medium text-blue-100 transition-colors hover:bg-white/10 hover:text-white"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            {isEn ? "Back to results" : "Retour aux résultats"}
          </Link>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="rounded-full bg-white/15 px-3 py-1 font-mono text-xs font-semibold text-white">
                {cv.public_ref} ·{" "}
                {cv.visibility === "anonymized"
                  ? isEn
                    ? "Anonymized profile"
                    : "Profil anonymisé"
                  : isEn
                    ? "Public"
                    : "Public"}
              </Badge>
              {cv.is_verified && (
                <Badge className="gap-1.5 rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-slate-950">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {isEn ? "Verified profile" : "Profil vérifié"}
                </Badge>
              )}
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {cv.title}
            </h1>

            <div className="flex flex-wrap gap-3 text-sm">
              {cv.location && (
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-blue-50">
                  <MapPin className="h-4 w-4 text-[#0066CC]" />
                  {cv.location}
                </span>
              )}
              {cv.availability && (
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-blue-50">
                  <Calendar className="h-4 w-4 text-[#C8102E]" />
                  {cv.availability}
                </span>
              )}
              {cv.relocation_ready && (
                <span className="inline-flex items-center gap-2 rounded-full bg-[#EAB308]/20 px-3.5 py-1.5 font-medium text-[#EAB308]">
                  <Plane className="h-4 w-4" />
                  {isEn
                    ? "Open to relocation / on-site missions"
                    : "Mobile pour relocalisation / mission"}
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Ligne tricolore BADOC */}
      <div className="grid h-1 w-full grid-cols-3">
        <div className="bg-[#0066CC]" />
        <div className="bg-[#EAB308]" />
        <div className="bg-[#C8102E]" />
      </div>

      {/* Corps du CV sur fond ardoise */}
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Colonne gauche : CV complet */}
          <div className="space-y-6 lg:col-span-8">
            <Card className="rounded-2xl border border-border/80 border-t-4 border-t-[#0066CC] bg-card shadow-sm">
              <CardHeader>
                <CardTitle className="text-base font-bold">
                  {isEn ? "Summary" : "Présentation"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                  {cv.bio ||
                    (isEn
                      ? "No summary provided for this profile."
                      : "Aucune présentation renseignée pour ce profil.")}
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border border-border/80 border-t-4 border-t-[#0066CC] bg-card shadow-sm">
              <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0066CC] text-white shadow-sm">
                  <Briefcase className="h-4 w-4" />
                </div>
                <CardTitle className="text-base font-bold">
                  {isEn ? "Work experience" : "Expériences professionnelles"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {experiences.length > 0 ? (
                  experiences.map((exp, index) => (
                    <div
                      key={`${exp.title}-${index}`}
                      className="rounded-r-xl border-l-4 border-[#0066CC] bg-muted/40 py-2.5 pl-4 pr-3"
                    >
                      <p className="text-sm font-bold text-foreground">
                        {exp.title}
                      </p>
                      <p className="text-xs font-medium text-muted-foreground">
                        {exp.organization}
                        {exp.period ? ` · ${exp.period}` : ""}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">
                    {isEn
                      ? "No experience listed."
                      : "Aucune expérience renseignée."}
                  </p>
                )}
              </CardContent>
            </Card>

            <Card className="rounded-2xl border border-border/80 border-t-4 border-t-[#C8102E] bg-card shadow-sm">
              <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C8102E] text-white shadow-sm">
                  <GraduationCap className="h-4 w-4" />
                </div>
                <CardTitle className="text-base font-bold">
                  {isEn ? "Education & degrees" : "Formations & diplômes"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {educations.length > 0 ? (
                  educations.map((edu, index) => (
                    <div
                      key={`${edu.degree}-${index}`}
                      className="rounded-r-xl border-l-4 border-[#C8102E] bg-muted/40 py-2.5 pl-4 pr-3"
                    >
                      <p className="text-sm font-bold text-foreground">
                        {edu.degree}
                      </p>
                      <p className="text-xs font-medium text-muted-foreground">
                        {edu.institution}
                        {edu.period ? ` · ${edu.period}` : ""}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">
                    {isEn
                      ? "No education listed."
                      : "Aucune formation renseignée."}
                  </p>
                )}
              </CardContent>
            </Card>

            <div className="grid gap-6 sm:grid-cols-2">
              <Card className="rounded-2xl border border-border/80 border-t-4 border-t-[#EAB308] bg-card shadow-sm">
                <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAB308] text-slate-950 shadow-sm">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <CardTitle className="text-base font-bold">
                    {isEn ? "Skills" : "Compétences"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {skills.length > 0 ? (
                    skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="rounded-full font-medium"
                      >
                        {skill}
                      </Badge>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      {isEn ? "Not provided." : "Non renseigné."}
                    </p>
                  )}
                </CardContent>
              </Card>

              <Card className="rounded-2xl border border-border/80 border-t-4 border-t-[#0066CC] bg-card shadow-sm">
                <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0066CC] text-white shadow-sm">
                    <Languages className="h-4 w-4" />
                  </div>
                  <CardTitle className="text-base font-bold">
                    {isEn ? "Languages" : "Langues"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {languages.length > 0 ? (
                    languages.map((l) => (
                      <Badge
                        key={l}
                        variant="outline"
                        className="rounded-full border-[#0066CC]/40 font-medium text-[#0066CC] dark:text-sky-300"
                      >
                        {l}
                      </Badge>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      {isEn ? "Not provided." : "Non renseigné."}
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Colonne droite : Contacter ce talent (reste visible au scroll) */}
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <RecruiterTalentCard cv={cv as SearchableCv} />
          </div>
        </div>
      </div>
    </main>
  );
}
