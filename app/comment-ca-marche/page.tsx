"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Search, ShieldCheck, UserPlus } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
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
    <main className="bg-background">
      {/* En-tête */}
      <section className="border-b bg-linear-to-b from-[#0066CC]/10 via-background to-background">
        <div className="mx-auto max-w-5xl space-y-4 px-4 py-16 sm:px-6">
          <Badge
            variant="outline"
            className="border-[#C8102E]/30 bg-[#C8102E]/10 text-xs font-semibold text-[#C8102E] dark:text-rose-400"
          >
            {isEn ? "User Guide" : "Mode d'emploi"}
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {isEn ? "How BADOC works" : "Comment fonctionne BADOC ?"}
          </h1>
          <p className="max-w-2xl text-muted-foreground">
            {isEn
              ? "A simple and secure bridge between Congolese diaspora skills and organizations looking for verified expertise."
              : "Une passerelle simple et sécurisée entre les compétences de la diaspora congolaise et les organisations qui recrutent."}
          </p>
        </div>
      </section>

      {/* Parcours Talents */}
      <section className="mx-auto max-w-5xl space-y-6 px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold tracking-tight">
            {isEn ? "For Talents" : "Pour les Talents"}
          </h2>
          <Link
            href="/connexion"
            className={buttonVariants({
              size: "sm",
              className: "bg-[#0066CC] text-white hover:bg-[#0052A3]",
            })}
          >
            {isEn ? "Get started" : "Commencer"}
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {talentSteps.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.step} className="border-border/70">
                <CardHeader className="space-y-2 pb-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#0066CC]">
                      {isEn ? `STEP ${item.step}` : `ÉTAPE ${item.step}`}
                    </span>
                    <Icon className="h-4 w-4 text-[#0066CC]" />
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

      {/* Parcours Recruteurs */}
      <section className="border-t bg-muted/20 py-14">
        <div className="mx-auto max-w-5xl space-y-6 px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-bold tracking-tight">
              {isEn ? "For Recruiters" : "Pour les Recruteurs"}
            </h2>
            <Link
              href="/recruteurs"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              {isEn ? "Search profiles" : "Rechercher des profils"}
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {recruiterSteps.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.step} className="border-border/70">
                  <CardHeader className="space-y-2 pb-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#C8102E]">
                        {isEn ? `STEP ${item.step}` : `ÉTAPE ${item.step}`}
                      </span>
                      <Icon className="h-4 w-4 text-[#C8102E]" />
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
        </div>
      </section>
    </main>
  );
}
