"use client";

import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Globe2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AProposPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const pillars = isEn
    ? [
        {
          icon: Users,
          color: "text-[#0066CC] bg-[#0066CC]/10",
          title: "Valuing skills",
          description:
            "Showcasing the expertise and experience of Congolese professionals across the diaspora through structured, verifiable profiles.",
        },
        {
          icon: Globe2,
          color: "text-[#C8102E] bg-[#C8102E]/10",
          title: "Bridging ecosystems",
          description:
            "Creating lasting collaboration and mobility opportunities between diaspora talent and organizations in the DRC and worldwide.",
        },
        {
          icon: ShieldCheck,
          color: "text-amber-700 bg-[#EAB308]/15 dark:text-amber-300",
          title: "Trust & confidentiality",
          description:
            "Protecting personal data by default with controlled visibility and a validation process for both profiles and recruiters.",
        },
      ]
    : [
        {
          icon: Users,
          color: "text-[#0066CC] bg-[#0066CC]/10",
          title: "Valoriser les compétences",
          description:
            "Mettre en lumière l'expertise et les parcours des professionnels congolais de la diaspora grâce à des profils structurés et vérifiables.",
        },
        {
          icon: Globe2,
          color: "text-[#C8102E] bg-[#C8102E]/10",
          title: "Créer des passerelles",
          description:
            "Favoriser des collaborations durables et la mobilité des compétences entre la diaspora, la RDC et l'international.",
        },
        {
          icon: ShieldCheck,
          color: "text-amber-700 bg-[#EAB308]/15 dark:text-amber-300",
          title: "Confiance & confidentialité",
          description:
            "Protéger les données personnelles par défaut avec une visibilité maîtrisée et une validation des profils comme des recruteurs.",
        },
      ];

  return (
    <main className="bg-background">
      {/* En-tête */}
      <section className="border-b bg-linear-to-b from-[#0066CC]/10 via-background to-background">
        <div className="mx-auto max-w-5xl space-y-5 px-4 py-16 sm:px-6">
          <Badge
            variant="outline"
            className="border-[#C8102E]/30 bg-[#C8102E]/10 text-xs font-semibold text-[#C8102E] dark:text-rose-400"
          >
            {isEn ? "About BADOC" : "À propos de BADOC"}
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {isEn
              ? "The synergy of skills serving the Congolese diaspora"
              : "La synergie des compétences au service de la diaspora congolaise"}
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {isEn
              ? "BADOC is a platform designed to highlight the skills and expertise of Congolese professionals in the diaspora and create concrete opportunities for inter-Congolese collaboration and sustainable development."
              : "BADOC est une plateforme conçue pour valoriser les compétences et l'expertise des Congolais issus de la diaspora, et créer des opportunités concrètes de collaboration et de développement durable."}
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mx-auto max-w-5xl space-y-10 px-4 py-14 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-t-4 border-t-[#0066CC]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Compass className="h-5 w-5 text-[#0066CC]" />
                {isEn ? "Our Mission" : "Notre mission"}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-relaxed text-muted-foreground">
              {isEn
                ? "Provide a reliable, modern HR hub where diaspora talents can structure their career paths and connect directly with verified companies, NGOs, and institutions seeking specialized expertise."
                : "Offrir un espace RH fiable et moderne où les talents de la diaspora peuvent structurer leur parcours et entrer directement en relation avec des entreprises, ONG et institutions vérifiées."}
            </CardContent>
          </Card>

          <Card className="border-t-4 border-t-[#EAB308]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Globe2 className="h-5 w-5 text-[#EAB308]" />
                {isEn ? "Our Vision" : "Notre vision"}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-relaxed text-muted-foreground">
              {isEn
                ? "Build an active, trusted international network turning diaspora expertise into measurable impact through recruitment, advisory, training, and mobility initiatives."
                : "Bâtir un réseau international actif et de confiance qui transforme l'expertise de la diaspora en impact concret via le recrutement, le conseil, la formation et la mobilité."}
            </CardContent>
          </Card>
        </div>

        {/* 3 Piliers */}
        <div className="grid gap-5 md:grid-cols-3">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="border-border/70">
                <CardHeader className="space-y-3 pb-2">
                  <div className={`w-fit rounded-lg p-2.5 ${item.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-base">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Coordonnées & Appel à l'action */}
      <section className="border-t bg-muted/25 py-14">
        <div className="mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 md:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight">
              {isEn ? "Contact the organization" : "Contacter l'organisation"}
            </h2>
            <p className="text-sm text-muted-foreground">
              {isEn
                ? "Questions about a partnership, recruiter verification, or our HR services? Reach out to our team."
                : "Une question sur un partenariat, la validation de votre compte recruteur ou nos services RH ? Contactez notre équipe."}
            </p>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#C8102E]" />
                <span>21 rue du Simplon, 75018 Paris, France</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#0066CC]" />
                <span>+32 466 375 538</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#EAB308]" />
                <span>contact@badocdiaspora.org</span>
              </li>
            </ul>
          </div>

          <Card className="flex flex-col justify-center">
            <CardContent className="space-y-4 p-6">
              <h3 className="text-lg font-semibold">
                {isEn
                  ? "Ready to join the network?"
                  : "Prêt à rejoindre le réseau ?"}
              </h3>
              <p className="text-sm text-muted-foreground">
                {isEn
                  ? "Create your free talent profile or apply for a verified recruiter account."
                  : "Créez gratuitement votre profil talent ou demandez un compte recruteur vérifié."}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/connexion"
                  className={buttonVariants({
                    className: "bg-[#0066CC] text-white hover:bg-[#0052A3]",
                  })}
                >
                  {isEn ? "Join BADOC" : "Rejoindre BADOC"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  href="/offres"
                  className={buttonVariants({ variant: "outline" })}
                >
                  {isEn ? "Browse jobs" : "Voir les offres"}
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
