"use client";

import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";


export default function ConfidentialitePage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const sections = isEn
    ? [
        {
          title: "1. Data collected",
          body: "We collect only the data necessary to operate the platform: account identity (name, email, role, organization for recruiters), CV information (title, location, summary, skills, languages, experience, education), private verification PDFs, job applications, and recruiter-talent messages.",
        },
        {
          title: "2. Purpose & visibility control",
          body: "Your data is used strictly to manage your member account, display your profile according to your chosen visibility mode (Private, Anonymized, or Public), process job applications, and deliver recruitment notifications.",
        },
        {
          title: "3. Security & private storage",
          body: "Authentication, database access control (Row Level Security), and file storage are hosted with Supabase. Verification PDFs are stored in a private bucket accessible only through authorized, temporary links. Email notifications are sent via Resend.",
        },
        {
          title: "4. Cookies & local preferences",
          body: "BADOC uses essential session cookies to keep you signed in and local browser storage solely to remember your display preferences (light/dark theme and FR/EN language). No advertising trackers are used.",
        },
        {
          title: "5. Your rights",
          body: "Depending on applicable data protection laws (such as GDPR for European residents), you may request access, correction, export, or deletion of your personal data at any time by writing to contact@badocdiaspora.org.",
        },
        {
          title: "6. Organization contact",
          body: "BADOC Diaspora — 21 rue du Simplon, 75018 Paris, France · +32 466 375 538 · contact@badocdiaspora.org.",
        },
      ]
    : [
        {
          title: "1. Données collectées",
          body: "Nous collectons uniquement les données nécessaires au fonctionnement de la plateforme : identité du compte (nom, e-mail, rôle, organisation pour les recruteurs), informations de CV (poste, ville, présentation, compétences, langues, expériences, formations), justificatifs PDF privés, candidatures et messages échangés.",
        },
        {
          title: "2. Finalité et maîtrise de la visibilité",
          body: "Vos données servent exclusivement à gérer votre compte membre, afficher votre profil selon le mode choisi (Privé, Anonymisé ou Public), traiter vos candidatures et transmettre les notifications de recrutement.",
        },
        {
          title: "3. Sécurité et stockage privé",
          body: "L'authentification, les règles d'accès à la base de données (Row Level Security) et le stockage des fichiers reposent sur Supabase. Les justificatifs PDF sont placés dans un espace privé accessible uniquement par liens sécurisés. Les e-mails de notification sont envoyés via Resend.",
        },
        {
          title: "4. Cookies et préférences locales",
          body: "BADOC utilise uniquement des cookies techniques nécessaires à la connexion ainsi que le stockage local du navigateur pour mémoriser vos préférences d'affichage (thème clair/sombre et langue FR/EN). Aucun traceur publicitaire n'est utilisé.",
        },
        {
          title: "5. Vos droits",
          body: "Conformément aux réglementations applicables (dont le RGPD pour les résidents européens), vous pouvez demander l'accès, la rectification, la portabilité ou la suppression de vos données personnelles à tout moment via contact@badocdiaspora.org.",
        },
        {
          title: "6. Contact",
          body: "BADOC Diaspora — 21 rue du Simplon, 75018 Paris, France · +32 466 375 538 · contact@badocdiaspora.org.",
        },
      ];

  return (
    <main className="mx-auto max-w-4xl space-y-8 px-4 py-14 sm:px-6">
      <div className="space-y-3">
        <Badge className="bg-[#0066CC]/10 text-[#0066CC]">
          {isEn ? "Privacy" : "Données personnelles"}
        </Badge>
        <h1 className="flex items-center gap-2.5 text-3xl font-bold tracking-tight sm:text-4xl">
          <ShieldCheck className="h-7 w-7 text-[#0066CC]" />
          {isEn
            ? "Privacy Policy"
            : "Politique de Confidentialité"}
        </h1>
        <p className="text-sm text-muted-foreground">
          {isEn
            ? "Last updated: December 2026"
            : "Dernière mise à jour : décembre 2026"}
        </p>
      </div>

      <div className="space-y-4">
        {sections.map((section) => (
          <Card key={section.title} className="rounded-2xl border-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{section.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-relaxed text-muted-foreground">
              {section.body}
            </CardContent>
          </Card>
        ))}
      </div>

      <p className="text-sm text-muted-foreground">
        {isEn ? "See also our " : "Consultez également nos "}
        <Link href="/cgu" className="text-[#0066CC] hover:underline">
          {isEn ? "Terms of Use" : "Conditions Générales d'Utilisation"}
        </Link>
        .
      </p>
    </main>
  );
}
