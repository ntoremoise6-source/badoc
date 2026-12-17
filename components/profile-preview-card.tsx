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
import { Card, CardContent } from "@/components/ui/card";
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

  // Modèle cohérent et complet pour l'aperçu (évite les mélanges de données de test)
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
          { label: "Languages", value: "3 (FR/EN/LN)" },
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
            org: "Tractebel / Engineering Consultancy · Brussels",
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
          { label: "Niveau", value: "Master (Bac+5)" },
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
    <Card className="w-full overflow-hidden rounded-2xl border border-border/80 border-t-4 border-t-[#0066CC] bg-card shadow-lg">
      {/* En-tête bleu profond */}
      <div className="space-y-4 bg-[#0B2545] px-6 py-5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge className="rounded-full bg-white/15 px-3 py-1 font-mono text-xs font-semibold text-white">
            {publicRef} · {isEn ? "Anonymized" : "Anonymisé"}
          </Badge>
          {isVerified && (
            <Badge className="gap-1.5 rounded-full bg-emerald-500 px-3 py-1 text-xs font-bold text-slate-950">
              <ShieldCheck className="h-3.5 w-3.5" />
              {isEn ? "Verified profile" : "Profil validé"}
            </Badge>
          )}
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            {display.title}
          </h3>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-blue-100/85 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#0066CC]" />
              {display.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#EAB308]" />
              {display.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#EAB308]">
              <Plane className="h-3.5 w-3.5" />
              {display.mobility}
            </span>
          </div>
        </div>

        {/* 3 indicateurs clés */}
        <div className="grid grid-cols-3 gap-2.5 pt-1">
          {display.highlights.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/10 bg-white/8 px-3 py-2 text-center"
            >
              <p className="text-sm font-bold text-white">{stat.value}</p>
              <p className="text-[11px] text-blue-100/75">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Corps à 3 onglets */}
      <CardContent className="p-6">
        <Tabs defaultValue="profil" className="w-full">
          <TabsList className="grid w-full grid-cols-3 rounded-xl bg-muted p-1">
            <TabsTrigger value="profil" className="rounded-lg text-xs font-semibold sm:text-sm">
              {isEn ? "1. Profile" : "1. Profil"}
            </TabsTrigger>
            <TabsTrigger value="parcours" className="rounded-lg text-xs font-semibold sm:text-sm">
              {isEn ? "2. Background" : "2. Parcours"}
            </TabsTrigger>
            <TabsTrigger value="verification" className="rounded-lg text-xs font-semibold sm:text-sm">
              {isEn ? "3. Verification" : "3. Vérification"}
            </TabsTrigger>
          </TabsList>

          {/* Onglet 1 : Profil */}
          <TabsContent value="profil" className="mt-5 space-y-5">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {display.bio}
            </p>

            <div className="space-y-2.5">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-foreground/80">
                <Sparkles className="h-3.5 w-3.5 text-[#EAB308]" />
                {isEn ? "ESCO Skills" : "Compétences ESCO"}
              </p>
              <div className="flex flex-wrap gap-2">
                {display.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="rounded-full font-medium"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-foreground/80">
                <Languages className="h-3.5 w-3.5 text-[#0066CC] dark:text-sky-400" />
                {isEn ? "Languages (CEFR)" : "Langues (CECR)"}
              </p>
              <div className="flex flex-wrap gap-2">
                {display.languages.map((l) => (
                  <Badge
                    key={l}
                    variant="outline"
                    className="rounded-full border-[#0066CC]/40 font-medium text-[#0066CC] dark:text-sky-300"
                  >
                    {l}
                  </Badge>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Onglet 2 : Parcours */}
          <TabsContent value="parcours" className="mt-5 space-y-4">
            <div className="space-y-2.5">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-foreground/80">
                <Briefcase className="h-3.5 w-3.5 text-[#0066CC]" />
                {isEn ? "Work experience" : "Expériences professionnelles"}
              </p>
              {display.experiences.map((exp) => (
                <div
                  key={exp.role}
                  className="rounded-r-xl border-l-4 border-[#0066CC] bg-muted/50 py-2.5 pl-4 pr-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <p className="text-sm font-bold">{exp.role}</p>
                    <span className="text-[11px] font-medium text-[#0066CC] dark:text-sky-400">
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

            <div className="space-y-2.5">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-foreground/80">
                <GraduationCap className="h-3.5 w-3.5 text-[#C8102E]" />
                {isEn ? "Education & certifications" : "Formations & certifications"}
              </p>
              {display.educations.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-r-xl border-l-4 border-[#C8102E] bg-muted/50 py-2.5 pl-4 pr-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <p className="text-sm font-bold">{edu.degree}</p>
                    <span className="text-[11px] font-medium text-[#C8102E] dark:text-rose-400">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{edu.school}</p>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Onglet 3 : Vérification */}
          <TabsContent value="verification" className="mt-5 space-y-3">
            {display.verifications.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-3 rounded-xl border border-border/80 bg-muted/30 p-3.5 text-sm"
              >
                <span className="flex items-center gap-2.5 font-medium">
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

            <div className="flex items-center gap-2 rounded-xl border border-dashed border-border p-3 text-xs text-muted-foreground">
              <Lock className="h-3.5 w-3.5 shrink-0 text-[#0066CC]" />
              <span>
                {isEn
                  ? "Supporting documents stay stored in a private vault and are only shared with your consent."
                  : "Les justificatifs restent dans un coffre-fort privé et ne sont partagés qu'avec votre accord."}
              </span>
            </div>
          </TabsContent>
        </Tabs>

        {/* Lien discret vers l'annuaire */}
        <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-4 text-xs">
          <span className="text-muted-foreground">
            {isEn ? "Anonymized demonstration profile" : "Aperçu de démonstration anonymisé"}
          </span>
          <Link
            href="/recruteurs"
            className="group inline-flex items-center gap-1 font-bold text-[#0066CC] hover:underline dark:text-sky-400"
          >
            {isEn ? "Browse real profiles" : "Explorer les profils"}
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
