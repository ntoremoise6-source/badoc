"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Clock,
  GraduationCap,
  Languages,
  Lock,
  MapPin,
  Plane,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export type DemoProfile = {
  id?: string;
  public_ref?: string;
  title?: string;
  location?: string;
  availability?: string;
  bio?: string;
  skills?: string[];
  languages?: string[];
  is_verified?: boolean;
};

export function ProfilePreviewCard({
  profile,
}: {
  profile?: DemoProfile | null;
}) {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const publicRef = profile?.public_ref || "REF-7C2E9-1A4B0";
  const isVerified = profile?.is_verified ?? true;

  const display = isEn
    ? {
        title: "Senior Civil Engineer — Infrastructure & Bridges",
        location: "Brussels, Belgium",
        availability: "Available immediately",
        mobility: "Open to DRC & hybrid missions",
        bio: "12 years of experience leading bridge, road, and public infrastructure projects in Europe. Specialized in tender management, site supervision, and technical coordination with local engineering teams.",
        highlights: [
          { label: "Experience", value: "12 yrs" },
          { label: "Degree", value: "M.Sc. Eng." },
          { label: "Languages", value: "4 spoken" },
        ],
        skills: [
          "Bridge project management · Expert",
          "Site supervision · Senior",
          "CAD / BIM software · Senior",
          "Public tenders · Confirmed",
          "Structural diagnostics · Confirmed",
        ],
        languages: ["French C2", "English C1", "Lingala C2", "Dutch B1"],
        experiences: [
          {
            role: "Lead Bridge & Infrastructure Project Manager",
            org: "Engineering Consultancy · Brussels",
            period: "2019 – Present",
            summary:
              "Supervision of €45M public works, scheduling, contractor coordination, and quality audits.",
          },
          {
            role: "Site Structural Engineer",
            org: "EuroInfra Group · Liège",
            period: "2014 – 2019",
            summary:
              "Reinforced concrete calculations, site safety oversight, and technical reporting.",
          },
        ],
        educations: [
          {
            degree: "Master of Science in Civil Engineering",
            school: "University of Liège · Belgium",
            period: "2009 – 2014",
          },
          {
            degree: "PMP Project Management Certification",
            school: "Project Management Institute",
            period: "2021",
          },
        ],
        verifications: [
          {
            label: "Degree — M.Sc. in Civil Engineering",
            status: "verified" as const,
            statusLabel: "Verified",
          },
          {
            label: "Employment certificate (2019 – Present)",
            status: "verified" as const,
            statusLabel: "Verified",
          },
          {
            label: "Language test — Dutch B1",
            status: "pending" as const,
            statusLabel: "In review",
          },
        ],
      }
    : {
        title: "Ingénieure Génie Civil — Infrastructures & Ouvrages d'art",
        location: "Bruxelles, Belgique",
        availability: "Disponible immédiatement",
        mobility: "Mobile RDC & missions hybrides",
        bio: "12 ans d'expérience dans la conduite de projets d'ouvrages d'art, routes et infrastructures publiques en Europe. Spécialisée en gestion d'appels d'offres, supervision de chantier et transfert de compétences vers les équipes locales.",
        highlights: [
          { label: "Expérience", value: "12 ans" },
          { label: "Niveau", value: "Master" },
          { label: "Langues", value: "4 parlées" },
        ],
        skills: [
          "Gestion de projets de ponts · Expert",
          "Supervision de chantier · Confirmé",
          "Logiciel CAO / BIM · Confirmé",
          "Appels d'offres publics · Confirmé",
          "Diagnostic structurel · Confirmé",
        ],
        languages: ["Français C2", "Anglais C1", "Lingala C2", "Néerlandais B1"],
        experiences: [
          {
            role: "Cheffe de projet ouvrages d'art",
            org: "Bureau d'études Infrastructures · Bruxelles",
            period: "2019 – Aujourd'hui",
            summary:
              "Pilotage de marchés publics (45 M€), coordination des entreprises et contrôle qualité.",
          },
          {
            role: "Ingénieure structure & chantier",
            org: "EuroInfra Groupe · Liège",
            period: "2014 – 2019",
            summary:
              "Dimensionnement béton armé, suivi sécurité sur site et reporting technique.",
          },
        ],
        educations: [
          {
            degree: "Master en Ingénierie Civile",
            school: "Université de Liège · Belgique",
            period: "2009 – 2014",
          },
          {
            degree: "Certification Gestion de Projet (PMP)",
            school: "Project Management Institute",
            period: "2021",
          },
        ],
        verifications: [
          {
            label: "Diplôme — Master en Ingénierie Civile",
            status: "verified" as const,
            statusLabel: "Validé",
          },
          {
            label: "Attestation d'emploi (2019 – Aujourd'hui)",
            status: "verified" as const,
            statusLabel: "Validé",
          },
          {
            label: "Test de langue — Néerlandais B1",
            status: "pending" as const,
            statusLabel: "En cours",
          },
        ],
      };

  return (
    <div className="w-full overflow-hidden rounded-3xl border border-white/80 bg-white/80 p-5 backdrop-blur-md shadow-[0_14px_42px_rgba(11,37,69,0.09),inset_0_1px_0_rgba(255,255,255,0.95)] dark:border-white/12 dark:bg-white/6 dark:shadow-[0_16px_46px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.16)] sm:p-6">
      <div className="grid items-stretch gap-6 lg:grid-cols-12">
        {/* Colonne gauche : carte d'identité compacte + 3 indicateurs */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl bg-[#0B2545] p-5 text-white shadow-lg shadow-[#0B2545]/20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 90% 10%, rgba(0,102,204,0.45) 0%, transparent 55%), radial-gradient(circle at 10% 95%, rgba(234,179,8,0.16) 0%, transparent 50%)",
              }}
            />
            <div className="relative z-10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge className="rounded-full bg-white/15 px-3 py-1 font-semibold tracking-wide font-semibold text-white">
                  {publicRef}
                </Badge>
                {isVerified && (
                  <Badge className="gap-1 rounded-full bg-emerald-400 px-2.5 py-1 text-[11px] font-bold text-slate-950">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {isEn ? "Verified" : "Validé"}
                  </Badge>
                )}
              </div>

              <div>
                <h3 className="text-lg font-extrabold leading-snug tracking-tight text-white sm:text-xl">
                  {display.title}
                </h3>
                <p className="mt-1.5 text-xs text-blue-100/80">
                  {isEn ? "Anonymized profile" : "Profil anonymisé"}
                </p>
              </div>

              <div className="space-y-1.5 pt-1 text-xs text-blue-100/90">
                <p className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                  {display.location}
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-[#EAB308]" />
                  {display.availability}
                </p>
                <p className="flex items-center gap-2 text-amber-300">
                  <Plane className="h-3.5 w-3.5 shrink-0" />
                  {display.mobility}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {display.highlights.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-200/80 bg-white/85 px-2.5 py-3 text-center shadow-xs dark:border-white/10 dark:bg-white/6"
              >
                <p className="text-sm font-extrabold text-foreground">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Colonne droite : 3 onglets clairs et aérés */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <Tabs defaultValue="profil" className="w-full">
            <TabsList className="grid w-full grid-cols-3 rounded-xl bg-slate-200/70 p-1 dark:bg-white/8">
              <TabsTrigger
                value="profil"
                className="rounded-lg text-xs font-semibold sm:text-sm"
              >
                {isEn ? "1. Profile" : "1. Profil"}
              </TabsTrigger>
              <TabsTrigger
                value="parcours"
                className="rounded-lg text-xs font-semibold sm:text-sm"
              >
                {isEn ? "2. Background" : "2. Parcours"}
              </TabsTrigger>
              <TabsTrigger
                value="verification"
                className="rounded-lg text-xs font-semibold sm:text-sm"
              >
                {isEn ? "3. Verification" : "3. Vérification"}
              </TabsTrigger>
            </TabsList>

            {/* Onglet 1 : Profil */}
            <TabsContent value="profil" className="mt-5 space-y-4">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {display.bio}
              </p>

              <div className="space-y-2">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-foreground/75">
                  <Sparkles className="h-3.5 w-3.5 text-[#EAB308]" />
                  {isEn ? "ESCO Skills" : "Compétences ESCO"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {display.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-slate-200/90 bg-slate-50 px-3 py-1 text-xs font-medium text-foreground/90 dark:border-white/12 dark:bg-white/8"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-foreground/75">
                  <Languages className="h-3.5 w-3.5 text-[#0066CC] dark:text-sky-400" />
                  {isEn ? "Languages (CEFR)" : "Langues (CECR)"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {display.languages.map((l) => (
                    <span
                      key={l}
                      className="rounded-full border border-[#0066CC]/30 bg-[#0066CC]/6 px-3 py-1 text-xs font-semibold text-[#0066CC] dark:border-sky-400/30 dark:bg-sky-400/10 dark:text-sky-300"
                    >
                      {l}
                    </span>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Onglet 2 : Parcours */}
            <TabsContent value="parcours" className="mt-5 space-y-4">
              <div className="space-y-2">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-foreground/75">
                  <Briefcase className="h-3.5 w-3.5 text-[#0066CC]" />
                  {isEn ? "Work experience" : "Expériences professionnelles"}
                </p>
                {display.experiences.map((exp) => (
                  <div
                    key={exp.role}
                    className="rounded-xl border border-slate-200/70 bg-slate-50/80 p-3 dark:border-white/10 dark:bg-white/5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <p className="text-sm font-bold">{exp.role}</p>
                      <span className="text-[11px] font-semibold text-[#0066CC] dark:text-sky-400">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">
                      {exp.org}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {exp.summary}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-foreground/75">
                  <GraduationCap className="h-3.5 w-3.5 text-[#C8102E]" />
                  {isEn
                    ? "Education & certifications"
                    : "Formations & certifications"}
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {display.educations.map((edu) => (
                    <div
                      key={edu.degree}
                      className="rounded-xl border border-slate-200/70 bg-slate-50/80 p-3 dark:border-white/10 dark:bg-white/5"
                    >
                      <p className="text-xs font-bold">{edu.degree}</p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">
                        {edu.school} · {edu.period}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Onglet 3 : Vérification */}
            <TabsContent value="verification" className="mt-5 space-y-2.5">
              {display.verifications.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/70 bg-slate-50/80 p-3 text-xs sm:text-sm dark:border-white/10 dark:bg-white/5"
                >
                  <span className="flex items-center gap-2 font-medium">
                    <Award className="h-4 w-4 shrink-0 text-[#0066CC] dark:text-sky-400" />
                    {item.label}
                  </span>
                  {item.status === "verified" ? (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {item.statusLabel}
                    </span>
                  ) : (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#EAB308]/20 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:text-amber-300">
                      <Clock className="h-3.5 w-3.5" />
                      {item.statusLabel}
                    </span>
                  )}
                </div>
              ))}

              <div className="flex items-center gap-2 rounded-xl bg-slate-100/80 p-3 text-xs text-muted-foreground dark:bg-white/5">
                <Lock className="h-3.5 w-3.5 shrink-0 text-[#0066CC] dark:text-sky-400" />
                <span>
                  {isEn
                    ? "Documents stay in a private vault and are only shared with your consent."
                    : "Les justificatifs restent dans un coffre-fort privé et ne sont partagés qu'avec votre accord."}
                </span>
              </div>
            </TabsContent>
          </Tabs>

          <div className="mt-5 flex items-center justify-between border-t border-slate-200/70 pt-3.5 text-xs dark:border-white/10">
            <span className="text-muted-foreground">
              {isEn
                ? "Anonymized demonstration profile"
                : "Aperçu de démonstration anonymisé"}
            </span>
            <Link
              href="/recruteurs"
              className="group inline-flex items-center gap-1 font-bold text-[#0066CC] hover:underline dark:text-sky-400"
            >
              {isEn ? "Browse real profiles" : "Explorer les profils"}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
