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
import { buttonVariants } from "@/components/ui/button";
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
    <main className="bg-background py-10">
      <div className="mx-auto max-w-5xl space-y-6 px-4 sm:px-6">
        <Link
          href="/recruteurs"
          className={buttonVariants({ variant: "ghost", size: "sm" })}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          {isEn ? "Back to results" : "Retour aux résultats"}
        </Link>

        {/* En-tête du CV */}
        <Card className="border-t-4 border-t-[#0066CC]">
          <CardHeader className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="outline" className="font-mono text-xs">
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
                <Badge className="gap-1 bg-emerald-600/10 text-emerald-700 dark:text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {isEn ? "Verified profile" : "Profil vérifié"}
                </Badge>
              )}
            </div>

            <CardTitle className="text-2xl sm:text-3xl">{cv.title}</CardTitle>

            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              {cv.location && (
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#0066CC]" />
                  {cv.location}
                </span>
              )}
              {cv.availability && (
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-[#C8102E]" />
                  {cv.availability}
                </span>
              )}
              {cv.relocation_ready && (
                <span className="flex items-center gap-1.5 text-amber-700 dark:text-amber-300">
                  <Plane className="h-4 w-4" />
                  {isEn
                    ? "Open to relocation / on-site missions"
                    : "Mobile pour relocalisation / mission"}
                </span>
              )}
            </div>
          </CardHeader>
        </Card>

        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Colonne gauche : CV complet */}
          <div className="space-y-6 lg:col-span-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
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

            <Card>
              <CardHeader className="flex flex-row items-center gap-2 space-y-0">
                <Briefcase className="h-4 w-4 text-[#0066CC]" />
                <CardTitle className="text-base">
                  {isEn ? "Work experience" : "Expériences professionnelles"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {experiences.length > 0 ? (
                  experiences.map((exp, index) => (
                    <div
                      key={`${exp.title}-${index}`}
                      className="border-l-2 border-[#0066CC]/40 pl-4"
                    >
                      <p className="text-sm font-semibold">{exp.title}</p>
                      <p className="text-xs text-muted-foreground">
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

            <Card>
              <CardHeader className="flex flex-row items-center gap-2 space-y-0">
                <GraduationCap className="h-4 w-4 text-[#C8102E]" />
                <CardTitle className="text-base">
                  {isEn ? "Education & degrees" : "Formations & diplômes"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {educations.length > 0 ? (
                  educations.map((edu, index) => (
                    <div
                      key={`${edu.degree}-${index}`}
                      className="border-l-2 border-[#C8102E]/40 pl-4"
                    >
                      <p className="text-sm font-semibold">{edu.degree}</p>
                      <p className="text-xs text-muted-foreground">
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
              <Card>
                <CardHeader className="flex flex-row items-center gap-2 space-y-0">
                  <Sparkles className="h-4 w-4 text-[#EAB308]" />
                  <CardTitle className="text-base">
                    {isEn ? "Skills" : "Compétences"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {skills.length > 0 ? (
                    skills.map((skill) => (
                      <Badge key={skill} variant="secondary">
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

              <Card>
                <CardHeader className="flex flex-row items-center gap-2 space-y-0">
                  <Languages className="h-4 w-4 text-[#0066CC]" />
                  <CardTitle className="text-base">
                    {isEn ? "Languages" : "Langues"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {languages.length > 0 ? (
                    languages.map((l) => (
                      <Badge key={l} variant="outline">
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

          {/* Colonne droite : Contacter ce talent */}
          <div className="lg:col-span-4">
            <RecruiterTalentCard cv={cv as SearchableCv} />
          </div>
        </div>
      </div>
    </main>
  );
}
