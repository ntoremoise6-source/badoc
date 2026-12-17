"use client";

import Link from "next/link";
import { FileText } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CguPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const sections = isEn
    ? [
        {
          title: "1. Purpose of the platform",
          body: "BADOC (badocdiaspora.org) is an online platform connecting Congolese diaspora professionals with companies, NGOs, and institutions. It allows talents to create structured profiles, upload private verification documents, apply for jobs, and receive messages from recruiters.",
        },
        {
          title: "2. Account creation & roles",
          body: "Access to member features requires creating an account with a valid email address. Users are responsible for keeping their login credentials confidential. Two member roles exist: Talent (free access to CV tools and job applications) and Recruiter (subject to prior verification and approval by the BADOC team before publishing job offers).",
        },
        {
          title: "3. Profile accuracy & verification",
          body: "Talents agree to provide truthful and up-to-date information regarding their experience, skills, and education. Supporting documents submitted for verification remain private and are used solely to review profile authenticity.",
        },
        {
          title: "4. Rules for recruiters",
          body: "Recruiters agree to publish only genuine, lawful, and non-discriminatory job offers, and to use the messaging tool strictly for legitimate recruitment purposes. BADOC reserves the right to suspend or reject any account that violates these rules.",
        },
        {
          title: "5. Intellectual property & availability",
          body: "The BADOC brand, logo, design, and platform content are protected by intellectual property law. BADOC strives to maintain continuous access to the service but may temporarily suspend it for maintenance or updates.",
        },
        {
          title: "6. Contact & changes",
          body: "These terms may be updated to reflect platform improvements or legal requirements. For any question, contact us at contact@badocdiaspora.org.",
        },
      ]
    : [
        {
          title: "1. Objet de la plateforme",
          body: "BADOC (badocdiaspora.org) est une plateforme en ligne mettant en relation les professionnels de la diaspora congolaise avec les entreprises, ONG et institutions. Elle permet aux talents de créer un profil structuré, de déposer des justificatifs privés, de postuler aux offres et de recevoir des messages de recruteurs.",
        },
        {
          title: "2. Inscription et rôles utilisateurs",
          body: "L'accès aux fonctionnalités membres nécessite la création d'un compte avec une adresse e-mail valide. Chaque utilisateur est responsable de la confidentialité de ses identifiants. Deux rôles existent : Talent (accès gratuit au CV et aux candidatures) et Recruteur (soumis à une validation préalable de l'équipe BADOC avant toute publication d'offre).",
        },
        {
          title: "3. Exactitude des profils et vérification",
          body: "Les talents s'engagent à fournir des informations sincères et à jour sur leurs expériences, compétences et diplômes. Les justificatifs PDF transmis pour vérification restent strictement privés et servent uniquement au contrôle d'authenticité du profil.",
        },
        {
          title: "4. Engagements des recruteurs",
          body: "Les recruteurs s'engagent à publier uniquement des offres d'emploi réelles, licites et non discriminatoires, et à utiliser la messagerie uniquement à des fins de recrutement légitimes. BADOC se réserve le droit de refuser ou suspendre tout compte ne respectant pas ces règles.",
        },
        {
          title: "5. Propriété intellectuelle et disponibilité",
          body: "La marque BADOC, son logo, son interface et ses contenus sont protégés par le droit de la propriété intellectuelle. BADOC s'efforce d'assurer l'accessibilité continue du service, sous réserve des opérations de maintenance et de mise à jour.",
        },
        {
          title: "6. Contact et évolution des CGU",
          body: "Les présentes conditions peuvent être mises à jour pour suivre l'évolution du service ou des obligations légales. Pour toute question : contact@badocdiaspora.org.",
        },
      ];

  return (
    <main className="mx-auto max-w-4xl space-y-8 px-4 py-14 sm:px-6">
      <div className="space-y-3">
        <Badge className="bg-[#0066CC]/10 text-[#0066CC]">
          {isEn ? "Legal" : "Cadre juridique"}
        </Badge>
        <h1 className="flex items-center gap-2.5 text-3xl font-bold tracking-tight sm:text-4xl">
          <FileText className="h-7 w-7 text-[#0066CC]" />
          {isEn
            ? "Terms of Use"
            : "Conditions Générales d'Utilisation"}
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
        {isEn ? "See also our " : "Consultez également notre "}
        <Link href="/confidentialite" className="text-[#0066CC] hover:underline">
          {isEn ? "Privacy Policy" : "Politique de confidentialité"}
        </Link>
        .
      </p>
    </main>
  );
}
