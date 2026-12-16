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
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TalentsPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const benefits = isEn
    ? [
        {
          icon: FileCheck2,
          color: "text-[#0066CC] bg-[#0066CC]/10",
          title: "Structured ESCO Profile",
          description:
            "Organize your experience, degrees, and language levels (CEFR) in an internationally recognized format.",
        },
        {
          icon: EyeOff,
          color: "text-[#C8102E] bg-[#C8102E]/10",
          title: "Anonymized by Default",
          description:
            "Keep full control over your visibility: share an anonymous reference with recruiters until you choose to reply.",
        },
        {
          icon: Award,
          color: "text-amber-700 bg-[#EAB308]/15 dark:text-amber-300",
          title: "Private Document Verification",
          description:
            "Upload your CV or diplomas securely in a private space to earn the verified badge on your profile.",
        },
        {
          icon: Globe2,
          color: "text-[#0066CC] bg-[#0066CC]/10",
          title: "Direct Opportunities",
          description:
            "Receive messages from verified companies, NGOs, and institutions directly by email and in your member inbox.",
        },
      ]
    : [
        {
          icon: FileCheck2,
          color: "text-[#0066CC] bg-[#0066CC]/10",
          title: "Profil structuré selon ESCO",
          description:
            "Valorisez vos expériences, diplômes et niveaux de langues (CECR) dans un format reconnu à l'international.",
        },
        {
          icon: EyeOff,
          color: "text-[#C8102E] bg-[#C8102E]/10",
          title: "Anonymat protégé par défaut",
          description:
            "Gardez le contrôle total sur votre visibilité : apparaissez sous référence anonyme jusqu'à ce que vous décidiez de répondre.",
        },
        {
          icon: Award,
          color: "text-amber-700 bg-[#EAB308]/15 dark:text-amber-300",
          title: "Vérification documentaire privée",
          description:
            "Déposez votre CV ou vos attestations dans un coffre-fort privé pour obtenir le badge Profil vérifié.",
        },
        {
          icon: Globe2,
          color: "text-[#0066CC] bg-[#0066CC]/10",
          title: "Opportunités ciblées",
          description:
            "Recevez les propositions des entreprises, ONG et institutions directement par e-mail et dans votre espace membre.",
        },
      ];

  return (
    <main className="bg-background">
      {/* En-tête */}
      <section className="border-b bg-linear-to-b from-[#0066CC]/10 via-background to-background">
        <div className="mx-auto max-w-5xl space-y-5 px-4 py-14 sm:px-6">
          <Badge className="bg-[#0066CC]/10 text-[#0066CC]">
            {isEn ? "Talent Space" : "Espace Talents"}
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {isEn
              ? "Showcase your expertise with BADOC"
              : "Valorisez votre expertise avec BADOC"}
          </h1>
          <p className="max-w-2xl text-muted-foreground">
            {isEn
              ? "Free for Congolese diaspora professionals. Build your skills passport, stay in control of your privacy, and connect with high-impact projects."
              : "Gratuit pour les professionnels de la diaspora congolaise. Créez votre passeport de compétences, maîtrisez votre confidentialité et accédez à des projets à fort impact."}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/connexion"
              className={buttonVariants({
                size: "lg",
                className: "bg-[#0066CC] text-white hover:bg-[#0052A3]",
              })}
            >
              {isEn ? "Create my CV" : "Créer mon CV"}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/comment-ca-marche"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              {isEn ? "How it works" : "Comment ça marche"}
            </Link>
          </div>
        </div>
      </section>

      {/* Avantages */}
      <section className="mx-auto max-w-5xl space-y-8 px-4 py-14 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2">
          {benefits.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="border-border/70">
                <CardHeader className="flex flex-row items-start gap-3 space-y-0 pb-2">
                  <div className={`rounded-lg p-2.5 ${item.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="pt-1 text-base">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="border-[#EAB308]/40 bg-[#EAB308]/5">
          <CardContent className="flex flex-wrap items-center justify-between gap-4 p-6">
            <div className="flex items-center gap-3">
              <Sparkles className="h-5 w-5 shrink-0 text-[#EAB308]" />
              <div className="text-sm">
                <p className="font-semibold">
                  {isEn
                    ? "100% free for talents"
                    : "100 % gratuit pour les talents"}
                </p>
                <p className="text-muted-foreground">
                  {isEn
                    ? "Your contact details are never exposed without your consent."
                    : "Vos coordonnées personnelles ne sont jamais exposées sans votre accord."}
                </p>
              </div>
            </div>
            <Link
              href="/mon-cv"
              className={buttonVariants({
                className: "bg-[#0066CC] text-white hover:bg-[#0052A3]",
              })}
            >
              <CheckCircle2 className="mr-2 h-4 w-4" />
              {isEn ? "Access my space" : "Accéder à mon espace"}
            </Link>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
