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
  User,
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import {
  RecruiterTalentCard,
  type SearchableCv,
} from "@/components/recruiter-talent-card";
import { Badge } from "@/components/ui/badge";
import {
  getLanguageLevelMeta,
  parseLanguageEntry,
  type LanguageLevel,
} from "@/lib/cv-options";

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

const LEVEL_LABELS_EN: Record<LanguageLevel, string> = {
  1: "Beginner",
  2: "Intermediate",
  3: "Fluent",
  4: "Advanced",
  5: "Native",
};

const GLASS_LIGHT =
  "border border-slate-200/80 bg-white/75 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_10px_30px_-15px_rgba(11,37,69,0.12)] dark:border-white/10 dark:bg-slate-900/55 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_14px_34px_-16px_rgba(0,0,0,0.5)]";

function HeroFlowLines() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1440 320"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M-60 250 C 300 70, 700 290, 1100 120 C 1280 45, 1400 90, 1500 40"
        stroke="url(#cvHeroLine)"
        strokeWidth="1.25"
        strokeOpacity="0.4"
      />
      <path
        d="M-40 100 C 360 260, 780 30, 1200 200"
        stroke="#EAB308"
        strokeWidth="1"
        strokeOpacity="0.28"
      />
      <circle cx="1100" cy="120" r="3" fill="#EAB308" fillOpacity="0.72" />
      <circle cx="360" cy="164" r="2.5" fill="#38BDF8" fillOpacity="0.68" />
      <defs>
        <linearGradient
          id="cvHeroLine"
          x1="0"
          y1="0"
          x2="1440"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#0066CC" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#C8102E" stopOpacity="0.55" />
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
      viewBox="0 0 1440 800"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M-80 220 C 260 60, 620 360, 980 170 C 1220 45, 1360 160, 1520 100"
        stroke="#0066CC"
        strokeWidth="1.2"
        strokeOpacity="0.14"
      />
      <path
        d="M-60 580 C 320 380, 700 660, 1120 450 C 1300 360, 1410 430, 1520 380"
        stroke="#EAB308"
        strokeWidth="1.1"
        strokeOpacity="0.18"
      />
      <circle cx="980" cy="170" r="3" fill="#0066CC" fillOpacity="0.32" />
      <circle cx="1120" cy="450" r="3" fill="#EAB308" fillOpacity="0.4" />
    </svg>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function RecruiterCvDetail({ cv }: { cv: any }) {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const fullName =
    cv.visibility === "public"
      ? [cv.first_name, cv.last_name].filter(Boolean).join(" ").trim()
      : "";

  const experiences = ((cv.experiences ?? []) as ExperienceItem[]).filter(
    (item) => item.title || item.organization
  );
  const educations = ((cv.educations ?? []) as EducationItem[]).filter(
    (item) => item.degree || item.institution
  );
  const skills = (cv.skills ?? []) as string[];
  const languages = (cv.languages ?? []) as string[];

  return (
    <main className="overflow-x-clip bg-slate-50 dark:bg-slate-950/90">
      {/* En-tête du CV atmosphérique #0B2545 */}
      <section className="relative overflow-hidden bg-[#0B2545] py-12 text-white">
        <div className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-[#0066CC]/32 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 -bottom-16 h-64 w-64 rounded-full bg-[#C8102E]/24 blur-3xl" />
        <HeroFlowLines />

        <div className="relative mx-auto max-w-5xl space-y-5 px-4 sm:px-6">
          <Link
            href="/recruteurs"
            className="inline-flex h-9 items-center rounded-lg px-2.5 text-sm font-medium text-blue-100 transition-colors hover:bg-white/10 hover:text-white"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            {isEn ? "Back to results" : "Retour aux résultats"}
          </Link>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-semibold tracking-wide text-white backdrop-blur-md">
                {cv.public_ref} ·{" "}
                {cv.visibility === "anonymized"
                  ? isEn
                    ? "Anonymized profile"
                    : "Profil anonymisé"
                  : "Public"}
              </Badge>
              {cv.is_verified && (
                <Badge className="gap-1.5 rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-slate-950">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {isEn ? "Verified profile" : "Profil vérifié"}
                </Badge>
              )}
            </div>

            <div className="space-y-1.5">
              {fullName && (
                <p className="flex items-center gap-2 text-lg font-semibold text-[#EAB308]">
                  <User className="h-4 w-4 shrink-0" />
                  {fullName}
                </p>
              )}
              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {cv.title}
              </h1>
            </div>

            <div className="flex flex-wrap gap-3 text-sm">
              {cv.location && (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/10 px-3.5 py-1.5 text-blue-50 backdrop-blur-md">
                  <MapPin className="h-4 w-4 text-sky-400" />
                  {cv.location}
                </span>
              )}
              {cv.availability && (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/10 px-3.5 py-1.5 text-blue-50 backdrop-blur-md">
                  <Calendar className="h-4 w-4 text-[#C8102E]" />
                  {cv.availability}
                </span>
              )}
              {cv.relocation_ready && (
                <span className="inline-flex items-center gap-2 rounded-full border border-[#EAB308]/30 bg-[#EAB308]/18 px-3.5 py-1.5 font-medium text-[#EAB308] backdrop-blur-md">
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

      {/* Corps du CV liquid mirror + lignes fluides */}
      <section className="relative overflow-hidden py-12">
        <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#0066CC]/8 blur-3xl dark:bg-[#0066CC]/14" />
        <LightFlowLines />

        <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            {/* Colonne gauche : CV complet */}
            <div className="space-y-6 lg:col-span-8">
              <div className={`rounded-2xl p-6 ${GLASS_LIGHT}`}>
                <h2 className="mb-3 text-base font-bold text-foreground">
                  {isEn ? "Summary" : "Présentation"}
                </h2>
                <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                  {cv.bio ||
                    (isEn
                      ? "No summary provided for this profile."
                      : "Aucune présentation renseignée pour ce profil.")}
                </p>
              </div>

              <div
                className={`relative overflow-hidden rounded-2xl p-6 ${GLASS_LIGHT}`}
              >
                <div className="pointer-events-none absolute -top-10 -right-10 h-24 w-24 rounded-full bg-[#0066CC]/12 blur-2xl" />
                <div className="relative space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/25">
                      <Briefcase className="h-4 w-4" />
                    </div>
                    <h2 className="text-base font-bold text-foreground">
                      {isEn ? "Work experience" : "Expériences professionnelles"}
                    </h2>
                  </div>

                  {experiences.length > 0 ? (
                    <div className="space-y-3">
                      {experiences.map((exp, index) => (
                        <div
                          key={`${exp.title}-${index}`}
                          className="rounded-xl border border-slate-200/70 bg-white/55 px-4 py-3 dark:border-white/8 dark:bg-white/4"
                        >
                          <p className="text-sm font-bold text-foreground">
                            {exp.title}
                          </p>
                          <p className="text-xs font-medium text-muted-foreground">
                            {exp.organization}
                            {exp.period ? ` · ${exp.period}` : ""}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      {isEn
                        ? "No experience listed."
                        : "Aucune expérience renseignée."}
                    </p>
                  )}
                </div>
              </div>

              <div
                className={`relative overflow-hidden rounded-2xl p-6 ${GLASS_LIGHT}`}
              >
                <div className="pointer-events-none absolute -top-10 -right-10 h-24 w-24 rounded-full bg-[#C8102E]/12 blur-2xl" />
                <div className="relative space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/25">
                      <GraduationCap className="h-4 w-4" />
                    </div>
                    <h2 className="text-base font-bold text-foreground">
                      {isEn ? "Education & degrees" : "Formations & diplômes"}
                    </h2>
                  </div>

                  {educations.length > 0 ? (
                    <div className="space-y-3">
                      {educations.map((edu, index) => (
                        <div
                          key={`${edu.degree}-${index}`}
                          className="rounded-xl border border-slate-200/70 bg-white/55 px-4 py-3 dark:border-white/8 dark:bg-white/4"
                        >
                          <p className="text-sm font-bold text-foreground">
                            {edu.degree}
                          </p>
                          <p className="text-xs font-medium text-muted-foreground">
                            {edu.institution}
                            {edu.period ? ` · ${edu.period}` : ""}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      {isEn
                        ? "No education listed."
                        : "Aucune formation renseignée."}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div
                  className={`relative overflow-hidden rounded-2xl p-6 ${GLASS_LIGHT}`}
                >
                  <div className="pointer-events-none absolute -top-10 -right-10 h-24 w-24 rounded-full bg-[#EAB308]/14 blur-2xl" />
                  <div className="relative space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAB308] text-slate-950 shadow-md shadow-[#EAB308]/25">
                        <Sparkles className="h-4 w-4" />
                      </div>
                      <h2 className="text-base font-bold text-foreground">
                        {isEn ? "Skills" : "Compétences"}
                      </h2>
                    </div>
                    <div className="flex flex-wrap gap-2">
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
                    </div>
                  </div>
                </div>

                <div
                  className={`relative overflow-hidden rounded-2xl p-6 ${GLASS_LIGHT}`}
                >
                  <div className="pointer-events-none absolute -top-10 -right-10 h-24 w-24 rounded-full bg-[#0066CC]/12 blur-2xl" />
                  <div className="relative space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/25">
                        <Languages className="h-4 w-4" />
                      </div>
                      <h2 className="text-base font-bold text-foreground">
                        {isEn ? "Languages" : "Langues"}
                      </h2>
                    </div>
                    {languages.length > 0 ? (
                      <div className="space-y-3">
                        {languages.map((raw) => {
                          const parsed = parseLanguageEntry(raw);
                          const meta = getLanguageLevelMeta(parsed.level);
                          const label = isEn
                            ? LEVEL_LABELS_EN[parsed.level]
                            : meta.label;
                          return (
                            <div key={raw} className="space-y-1.5">
                              <div className="flex items-center justify-between gap-2 text-xs">
                                <span className="font-semibold text-foreground">
                                  {parsed.name || raw}
                                </span>
                                <span className="text-muted-foreground">
                                  {label} ({meta.cefr})
                                </span>
                              </div>
                              <div
                                className="grid grid-cols-5 gap-1.5"
                                aria-label={`${parsed.name}: ${label} (${parsed.level}/5)`}
                              >
                                {[1, 2, 3, 4, 5].map((segment) => (
                                  <span
                                    key={segment}
                                    className={`h-2 rounded-full transition-colors ${
                                      segment <= parsed.level
                                        ? "bg-[#0066CC]"
                                        : "bg-slate-200 dark:bg-slate-700"
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        {isEn ? "Not provided." : "Non renseigné."}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Colonne droite : Contacter ce talent (reste visible au scroll) */}
            <div className="lg:sticky lg:top-24 lg:col-span-4">
              <RecruiterTalentCard cv={cv as SearchableCv} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
