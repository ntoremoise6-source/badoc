"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Search,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CommentCaMarchePage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const talentSteps = isEn
    ? [
        {
          step: "01",
          icon: UserPlus,
          title: "Create your account",
          description:
            "Sign up in seconds with your email address to access your private member space.",
        },
        {
          step: "02",
          icon: ShieldCheck,
          title: "Complete & verify your CV",
          description:
            "Add your experience, degrees, and ESCO skills, then choose Private, Anonymized, or Public mode.",
        },
        {
          step: "03",
          icon: CheckCircle2,
          title: "Receive opportunities",
          description:
            "Recruiters contact you through the platform; you read messages in your inbox and via email.",
        },
      ]
    : [
        {
          step: "01",
          icon: UserPlus,
          title: "Créez votre compte",
          description:
            "Inscrivez-vous en quelques secondes avec votre adresse e-mail pour accéder à votre espace membre.",
        },
        {
          step: "02",
          icon: ShieldCheck,
          title: "Complétez et vérifiez votre CV",
          description:
            "Renseignez vos expériences, diplômes et compétences ESCO, puis choisissez le mode Privé, Anonymisé ou Public.",
        },
        {
          step: "03",
          icon: CheckCircle2,
          title: "Recevez des opportunités",
          description:
            "Les recruteurs vous contactent via la plateforme : consultez leurs messages dans votre boîte de réception et par e-mail.",
        },
      ];

  const recruiterSteps = isEn
    ? [
        {
          step: "01",
          icon: Search,
          title: "Search by skill or city",
          description:
            "Filter verified diaspora profiles by profession, location, or reference code.",
        },
        {
          step: "02",
          icon: ShieldCheck,
          title: "Review full profiles",
          description:
            "Consult complete career backgrounds, education, and availability while respecting anonymity.",
        },
        {
          step: "03",
          icon: ArrowRight,
          title: "Contact directly",
          description:
            "Send your opportunity in one click; the talent is notified immediately.",
        },
      ]
    : [
        {
          step: "01",
          icon: Search,
          title: "Recherchez par métier ou ville",
          description:
            "Filtrez les profils vérifiés de la diaspora selon le poste recherché, la localisation ou la référence.",
        },
        {
          step: "02",
          icon: ShieldCheck,
          title: "Consultez les CV complets",
          description:
            "Accédez au parcours détaillé, aux formations et à la disponibilité tout en respectant l'anonymat.",
        },
        {
          step: "03",
          icon: ArrowRight,
          title: "Contactez directement",
          description:
            "Envoyez votre proposition en un clic : le talent est notifié immédiatement.",
        },
      ];

  return (
    <main className="overflow-x-clip bg-background">
      {/* En-tête */}
      <section className="bg-linear-to-b from-[#0066CC]/12 via-background to-background">
        <div className="mx-auto max-w-5xl space-y-5 px-4 py-16 sm:px-6">
          <Badge className="rounded-full bg-[#C8102E] px-3.5 py-1 text-xs font-semibold tracking-wide text-white uppercase shadow-sm">
            {isEn ? "User Guide" : "Mode d'emploi"}
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {isEn ? "How BADOC works" : "Comment fonctionne BADOC ?"}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
            {isEn
              ? "A simple and secure bridge between Congolese diaspora skills and organizations looking for verified expertise."
              : "Une passerelle simple et sécurisée entre les compétences de la diaspora congolaise et les organisations qui recrutent."}
          </p>
        </div>
      </section>

      {/* Ligne tricolore BADOC */}
      <div className="grid h-1 w-full grid-cols-3">
        <div className="bg-[#0066CC]" />
        <div className="bg-[#EAB308]" />
        <div className="bg-[#C8102E]" />
      </div>

      {/* Parcours Talents sur fond ardoise */}
      <section className="bg-slate-100 py-16 dark:bg-slate-900/70">
        <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <Badge className="rounded-full bg-[#0066CC] px-3 py-0.5 text-xs font-semibold text-white">
                {isEn ? "Talents" : "Talents"}
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {isEn ? "For Talents" : "Pour les Talents"}
              </h2>
            </div>
            <Link
              href="/connexion"
              className="group inline-flex h-10 items-center justify-center rounded-xl bg-[#0066CC] px-5 text-sm font-semibold text-white shadow-md shadow-[#0066CC]/25 transition-colors hover:bg-[#0052A3]"
            >
              {isEn ? "Get started" : "Commencer"}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {talentSteps.map((item) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.step}
                  className="rounded-2xl border border-border/80 border-t-4 border-t-[#0066CC] bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <CardHeader className="space-y-4 pb-2">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#0066CC]/12 px-2.5 py-1 font-mono text-xs font-bold text-[#0066CC] dark:bg-[#0066CC]/25 dark:text-sky-300">
                        {isEn ? `STEP ${item.step}` : `ÉTAPE ${item.step}`}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/25">
                        <Icon className="h-5 w-5" />
                      </div>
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

      {/* Parcours Recruteurs : bandeau plein bleu profond */}
      <section className="bg-[#0B2545] py-16 text-white">
        <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <Badge className="rounded-full bg-[#EAB308] px-3 py-0.5 text-xs font-bold text-slate-950">
                {isEn ? "Recruiters" : "Recruteurs"}
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {isEn ? "For Recruiters" : "Pour les Recruteurs"}
              </h2>
            </div>
            <Link
              href="/recruteurs"
              className="group inline-flex h-10 items-center justify-center rounded-xl bg-[#C8102E] px-5 text-sm font-semibold text-white shadow-md shadow-[#C8102E]/30 transition-colors hover:bg-red-700"
            >
              {isEn ? "Search profiles" : "Rechercher des profils"}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {recruiterSteps.map((item) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.step}
                  className="rounded-2xl border border-white/15 border-t-4 border-t-[#C8102E] bg-white/8 text-white shadow-lg backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:bg-white/12"
                >
                  <CardHeader className="space-y-4 pb-2">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#EAB308] px-2.5 py-1 font-mono text-xs font-bold text-slate-950">
                        {isEn ? `STEP ${item.step}` : `ÉTAPE ${item.step}`}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C8102E] text-white shadow-md">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <CardTitle className="text-base font-bold text-white">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm leading-relaxed text-blue-100/85">
                    {item.description}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
