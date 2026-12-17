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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AProposPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const pillars = isEn
    ? [
        {
          icon: Users,
          iconClass: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/25",
          topBorderClass: "border-t-[#0066CC]",
          title: "Valuing skills",
          description:
            "Showcasing the expertise and experience of Congolese professionals across the diaspora through structured, verifiable profiles.",
        },
        {
          icon: Globe2,
          iconClass: "bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/25",
          topBorderClass: "border-t-[#C8102E]",
          title: "Bridging ecosystems",
          description:
            "Creating lasting collaboration and mobility opportunities between diaspora talent and organizations in the DRC and worldwide.",
        },
        {
          icon: ShieldCheck,
          iconClass: "bg-[#EAB308] text-slate-950 shadow-md shadow-[#EAB308]/25",
          topBorderClass: "border-t-[#EAB308]",
          title: "Trust & confidentiality",
          description:
            "Protecting personal data by default with controlled visibility and a validation process for both profiles and recruiters.",
        },
      ]
    : [
        {
          icon: Users,
          iconClass: "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/25",
          topBorderClass: "border-t-[#0066CC]",
          title: "Valoriser les compétences",
          description:
            "Mettre en lumière l'expertise et les parcours des professionnels congolais de la diaspora grâce à des profils structurés et vérifiables.",
        },
        {
          icon: Globe2,
          iconClass: "bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/25",
          topBorderClass: "border-t-[#C8102E]",
          title: "Créer des passerelles",
          description:
            "Favoriser des collaborations durables et la mobilité des compétences entre la diaspora, la RDC et l'international.",
        },
        {
          icon: ShieldCheck,
          iconClass: "bg-[#EAB308] text-slate-950 shadow-md shadow-[#EAB308]/25",
          topBorderClass: "border-t-[#EAB308]",
          title: "Confiance & confidentialité",
          description:
            "Protéger les données personnelles par défaut avec une visibilité maîtrisée et une validation des profils comme des recruteurs.",
        },
      ];

  return (
    <main className="overflow-x-clip bg-background">
      {/* En-tête */}
      <section className="bg-linear-to-b from-[#0066CC]/12 via-background to-background">
        <div className="mx-auto max-w-5xl space-y-5 px-4 py-16 sm:px-6">
          <Badge className="rounded-full bg-[#C8102E] px-3.5 py-1 text-xs font-semibold tracking-wide text-white uppercase shadow-sm">
            {isEn ? "About BADOC" : "À propos de BADOC"}
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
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

      {/* Ligne tricolore BADOC */}
      <div className="grid h-1 w-full grid-cols-3">
        <div className="bg-[#0066CC]" />
        <div className="bg-[#EAB308]" />
        <div className="bg-[#C8102E]" />
      </div>

      {/* Mission, Vision & 3 Piliers sur fond ardoise */}
      <section className="bg-slate-100 py-16 dark:bg-slate-900/70">
        <div className="mx-auto max-w-5xl space-y-10 px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="rounded-2xl border border-border/80 border-t-4 border-t-[#0066CC] bg-card shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-lg font-bold">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/25">
                    <Compass className="h-5 w-5" />
                  </div>
                  {isEn ? "Our Mission" : "Notre mission"}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-muted-foreground">
                {isEn
                  ? "Provide a reliable, modern HR hub where diaspora talents can structure their career paths and connect directly with verified companies, NGOs, and institutions seeking specialized expertise."
                  : "Offrir un espace RH fiable et moderne où les talents de la diaspora peuvent structurer leur parcours et entrer directement en relation avec des entreprises, ONG et institutions vérifiées."}
              </CardContent>
            </Card>

            <Card className="rounded-2xl border border-border/80 border-t-4 border-t-[#EAB308] bg-card shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-lg font-bold">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAB308] text-slate-950 shadow-md shadow-[#EAB308]/25">
                    <Globe2 className="h-5 w-5" />
                  </div>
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
          <div className="grid gap-6 md:grid-cols-3">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.title}
                  className={`rounded-2xl border border-border/80 border-t-4 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${item.topBorderClass}`}
                >
                  <CardHeader className="space-y-4 pb-2">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.iconClass}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-base font-bold">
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
        </div>
      </section>

      {/* Coordonnées & Appel à l'action (Bleu profond) */}
      <section className="bg-[#0B2545] py-16 text-white">
        <div className="mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 md:grid-cols-2">
          <div className="space-y-5">
            <Badge className="rounded-full bg-[#EAB308] px-3.5 py-1 text-xs font-bold text-slate-950">
              {isEn ? "Contact" : "Contact"}
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {isEn ? "Contact the organization" : "Contacter l'organisation"}
            </h2>
            <p className="text-sm leading-relaxed text-blue-100/85">
              {isEn
                ? "Questions about a partnership, recruiter verification, or our HR services? Reach out to our team."
                : "Une question sur un partenariat, la validation de votre compte recruteur ou nos services RH ? Contactez notre équipe."}
            </p>
            <ul className="space-y-3 text-sm text-blue-50/90">
              <li className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#C8102E] text-white">
                  <MapPin className="h-4 w-4" />
                </div>
                <span>21 rue du Simplon, 75018 Paris, France</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0066CC] text-white">
                  <Phone className="h-4 w-4" />
                </div>
                <span>+32 466 375 538</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAB308] text-slate-950">
                  <Mail className="h-4 w-4" />
                </div>
                <span>contact@badocdiaspora.org</span>
              </li>
            </ul>
          </div>

          <Card className="flex flex-col justify-center rounded-2xl border border-white/15 border-t-4 border-t-[#EAB308] bg-white/8 text-white shadow-xl backdrop-blur-xs">
            <CardContent className="space-y-5 p-7">
              <h3 className="text-xl font-bold text-white">
                {isEn
                  ? "Ready to join the network?"
                  : "Prêt à rejoindre le réseau ?"}
              </h3>
              <p className="text-sm leading-relaxed text-blue-100/85">
                {isEn
                  ? "Create your free talent profile or apply for a verified recruiter account."
                  : "Créez gratuitement votre profil talent ou demandez un compte recruteur vérifié."}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/connexion"
                  className="group inline-flex h-11 items-center justify-center rounded-xl bg-[#EAB308] px-6 text-sm font-bold text-slate-950 shadow-md transition-colors hover:bg-amber-400"
                >
                  {isEn ? "Join BADOC" : "Rejoindre BADOC"}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/offres"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-white/40 bg-white/10 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/20"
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
