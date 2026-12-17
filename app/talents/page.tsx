"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  EyeOff,
  FileCheck2,
  Globe2,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TalentsPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const benefits = isEn
    ? [
        {
          icon: FileCheck2,
          iconClass: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/25",
          topBorderClass: "border-t-[#0066CC]",
          title: "Structured ESCO Profile",
          description:
            "Organize your experience, degrees, and language levels (CEFR) in an internationally recognized format.",
        },
        {
          icon: EyeOff,
          iconClass: "bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/25",
          topBorderClass: "border-t-[#C8102E]",
          title: "Anonymized by Default",
          description:
            "Keep full control over your visibility: share an anonymous reference with recruiters until you choose to reply.",
        },
        {
          icon: Award,
          iconClass: "bg-[#EAB308] text-slate-950 shadow-md shadow-[#EAB308]/25",
          topBorderClass: "border-t-[#EAB308]",
          title: "Private Document Verification",
          description:
            "Upload your CV or diplomas securely in a private space to earn the verified badge on your profile.",
        },
        {
          icon: Globe2,
          iconClass: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/25",
          topBorderClass: "border-t-[#0066CC]",
          title: "Direct Opportunities",
          description:
            "Receive messages from verified companies, NGOs, and institutions directly by email and in your member inbox.",
        },
      ]
    : [
        {
          icon: FileCheck2,
          iconClass: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/25",
          topBorderClass: "border-t-[#0066CC]",
          title: "Profil structuré selon ESCO",
          description:
            "Valorisez vos expériences, diplômes et niveaux de langues (CECR) dans un format reconnu à l'international.",
        },
        {
          icon: EyeOff,
          iconClass: "bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/25",
          topBorderClass: "border-t-[#C8102E]",
          title: "Anonymat protégé par défaut",
          description:
            "Gardez le contrôle total sur votre visibilité : apparaissez sous référence anonyme jusqu'à ce que vous décidiez de répondre.",
        },
        {
          icon: Award,
          iconClass: "bg-[#EAB308] text-slate-950 shadow-md shadow-[#EAB308]/25",
          topBorderClass: "border-t-[#EAB308]",
          title: "Vérification documentaire privée",
          description:
            "Déposez votre CV ou vos attestations dans un coffre-fort privé pour obtenir le badge Profil vérifié.",
        },
        {
          icon: Globe2,
          iconClass: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/25",
          topBorderClass: "border-t-[#0066CC]",
          title: "Opportunités ciblées",
          description:
            "Recevez les propositions des entreprises, ONG et institutions directement par e-mail et dans votre espace membre.",
        },
      ];

  return (
    <main className="overflow-x-clip bg-background">
      {/* En-tête */}
      <section className="bg-linear-to-b from-[#0066CC]/12 via-background to-background">
        <div className="mx-auto max-w-5xl space-y-5 px-4 py-16 sm:px-6">
          <Badge className="rounded-full bg-[#0066CC] px-3.5 py-1 text-xs font-semibold tracking-wide text-white uppercase shadow-sm">
            {isEn ? "Talent Space" : "Espace Talents"}
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {isEn
              ? "Showcase your expertise with BADOC"
              : "Valorisez votre expertise avec BADOC"}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
            {isEn
              ? "Free for Congolese diaspora professionals. Build your skills passport, stay in control of your privacy, and connect with high-impact projects."
              : "Gratuit pour les professionnels de la diaspora congolaise. Créez votre passeport de compétences, maîtrisez votre confidentialité et accédez à des projets à fort impact."}
          </p>

          <div className="flex flex-wrap gap-3.5 pt-2">
            <Link
              href="/connexion"
              className="group inline-flex h-11 items-center justify-center rounded-xl bg-[#0066CC] px-6 text-sm font-semibold text-white shadow-md shadow-[#0066CC]/30 transition-all hover:bg-[#0052A3] hover:shadow-lg"
            >
              {isEn ? "Create my CV" : "Créer mon CV"}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/comment-ca-marche"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-[#0066CC]/50 bg-transparent px-6 text-sm font-semibold text-[#0066CC] transition-colors hover:bg-[#0066CC] hover:text-white dark:border-sky-400/50 dark:text-sky-300 dark:hover:bg-sky-400 dark:hover:text-slate-950"
            >
              {isEn ? "How it works" : "Comment ça marche"}
            </Link>
          </div>
        </div>
      </section>

      {/* Ligne tricolore BADOC */}
      <div className="grid h-1 w-full grid-cols-3">
        <div className="bg-[#0066CC]" />
        <div className="bg-[#EAB308]" />
        <div className="bg-[#C8102E]" />
      </div>

      {/* Avantages sur fond ardoise contrasté */}
      <section className="bg-slate-100 py-16 dark:bg-slate-900/70">
        <div className="mx-auto max-w-5xl space-y-10 px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2">
            {benefits.map((item) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.title}
                  className={`rounded-2xl border border-border/80 border-t-4 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${item.topBorderClass}`}
                >
                  <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-2">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.iconClass}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="pt-2 text-base font-bold">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Bandeau de réassurance bleu profond */}
          <div className="overflow-hidden rounded-3xl border-t-4 border-t-[#EAB308] bg-[#0B2545] p-6 text-white shadow-xl sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAB308] text-slate-950 shadow-md">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div className="text-sm">
                  <p className="text-base font-bold text-white">
                    {isEn
                      ? "100% free for talents"
                      : "100 % gratuit pour les talents"}
                  </p>
                  <p className="text-blue-100/85">
                    {isEn
                      ? "Your contact details are never exposed without your consent."
                      : "Vos coordonnées personnelles ne sont jamais exposées sans votre accord."}
                  </p>
                </div>
              </div>
              <Link
                href="/mon-cv"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-[#EAB308] px-6 text-sm font-bold text-slate-950 shadow-md transition-colors hover:bg-amber-400"
              >
                <CheckCircle2 className="mr-2 h-4 w-4" />
                {isEn ? "Access my space" : "Accéder à mon espace"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
