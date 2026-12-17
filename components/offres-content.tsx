"use client";

import Link from "next/link";
import { ArrowRight, Briefcase, Building2, MapPin, Search } from "lucide-react";
import { ApplyOfferButton } from "@/components/apply-offer-button";
import { useLanguage } from "@/components/language-provider";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export type PublicOffer = {
  id: string;
  title: string;
  company_name: string;
  location: string;
  contract_type: string;
  work_mode: string;
  description: string;
  required_skills: string[] | null;
};

export function OffresContent({
  offers,
  keyword,
  isLoggedIn,
  appliedOfferIds,
}: {
  offers: PublicOffer[];
  keyword: string;
  isLoggedIn: boolean;
  appliedOfferIds: string[];
}) {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const appliedSet = new Set(appliedOfferIds);

  return (
    <main className="overflow-x-clip bg-background">
      {/* En-tête & recherche */}
      <section className="bg-linear-to-b from-[#0066CC]/12 via-background to-background">
        <div className="mx-auto max-w-5xl space-y-5 px-4 py-16 sm:px-6">
          <Badge className="rounded-full bg-[#EAB308] px-3.5 py-1 text-xs font-bold tracking-wide text-slate-950 uppercase shadow-sm">
            {isEn ? "BADOC Opportunities" : "Opportunités BADOC"}
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {isEn ? "Jobs & missions" : "Offres d'emploi & missions"}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
            {isEn
              ? "Apply in one click with your BADOC CV to verified companies, NGOs, and institutions."
              : "Postulez en un clic avec votre CV BADOC auprès d'entreprises, ONG et institutions vérifiées."}
          </p>

          <form
            method="GET"
            className="flex max-w-xl flex-col gap-2.5 pt-2 sm:flex-row"
          >
            <Input
              name="q"
              defaultValue={keyword}
              placeholder={
                isEn
                  ? "Role, company or city (e.g. Bukavu, Data Analyst...)"
                  : "Poste, entreprise ou ville (ex: Bukavu, Data Analyst...)"
              }
              className="h-11 rounded-xl border-border/80 bg-background"
            />
            <button
              type="submit"
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl bg-[#0066CC] px-6 text-sm font-semibold text-white shadow-md shadow-[#0066CC]/25 transition-colors hover:bg-[#0052A3]"
            >
              <Search className="mr-2 h-4 w-4" />
              {isEn ? "Search" : "Rechercher"}
            </button>
          </form>
        </div>
      </section>

      {/* Ligne tricolore BADOC */}
      <div className="grid h-1 w-full grid-cols-3">
        <div className="bg-[#0066CC]" />
        <div className="bg-[#EAB308]" />
        <div className="bg-[#C8102E]" />
      </div>

      {/* Liste des offres sur fond ardoise */}
      <section className="bg-slate-100 py-14 dark:bg-slate-900/70">
        <div className="mx-auto max-w-5xl space-y-6 px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-muted-foreground">
              <span className="font-bold text-foreground">{offers.length}</span>{" "}
              {isEn ? "open position(s)" : "offre(s) ouverte(s)"}
              {keyword
                ? isEn
                  ? ` for “${keyword}”`
                  : ` pour « ${keyword} »`
                : ""}
            </p>
            {keyword && (
              <Link
                href="/offres"
                className="inline-flex h-8 items-center rounded-lg px-3 text-xs font-semibold text-[#0066CC] transition-colors hover:bg-[#0066CC]/10 dark:text-sky-400"
              >
                {isEn ? "Reset" : "Réinitialiser"}
              </Link>
            )}
          </div>

          {offers.length === 0 ? (
            <Card className="rounded-2xl border-2 border-dashed border-border bg-card">
              <CardContent className="py-12 text-center text-sm text-muted-foreground">
                {isEn
                  ? "No published job offer matches your search yet."
                  : "Aucune offre publiée ne correspond à votre recherche pour le moment."}
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-5">
              {offers.map((offer, index) => {
                const skills = offer.required_skills ?? [];
                const isBlue = index % 2 === 0;
                return (
                  <Card
                    key={offer.id}
                    className={`rounded-2xl border border-border/80 border-l-4 bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${
                      isBlue ? "border-l-[#0066CC]" : "border-l-[#C8102E]"
                    }`}
                  >
                    <CardHeader className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge
                          className={`rounded-full px-3 py-0.5 text-xs font-semibold text-white ${
                            isBlue ? "bg-[#0066CC]" : "bg-[#C8102E]"
                          }`}
                        >
                          <Briefcase className="mr-1.5 h-3.5 w-3.5" />
                          {offer.contract_type} · {offer.work_mode}
                        </Badge>
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-foreground/80">
                          <MapPin className="h-3.5 w-3.5 text-[#C8102E]" />
                          {offer.location}
                        </span>
                      </div>

                      <CardTitle className="text-xl font-bold">
                        {offer.title}
                      </CardTitle>

                      <p className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                        <Building2 className="h-4 w-4 text-[#0066CC] dark:text-sky-400" />
                        {offer.company_name}
                      </p>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                        {offer.description}
                      </p>

                      {skills.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {skills.map((skill) => (
                            <Badge
                              key={skill}
                              variant="secondary"
                              className="rounded-full font-medium"
                            >
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      )}

                      <div className="pt-1">
                        <ApplyOfferButton
                          offerId={offer.id}
                          isLoggedIn={isLoggedIn}
                          alreadyApplied={appliedSet.has(offer.id)}
                        />
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Bandeau recruteur bleu profond */}
      <section className="bg-[#0B2545] py-14 text-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-6 px-4 sm:px-6">
          <div className="space-y-1.5">
            <p className="text-lg font-bold text-white sm:text-xl">
              {isEn
                ? "Are you hiring for your organization?"
                : "Vous recrutez pour votre organisation ?"}
            </p>
            <p className="text-sm text-blue-100/85">
              {isEn
                ? "Publish your open roles and receive structured applications directly."
                : "Publiez vos offres et recevez directement les candidatures structurées de la diaspora."}
            </p>
          </div>
          <Link
            href="/espace-recruteur"
            className="group inline-flex h-11 items-center justify-center rounded-xl bg-[#EAB308] px-6 text-sm font-bold text-slate-950 shadow-md transition-colors hover:bg-amber-400"
          >
            {isEn ? "Post a job offer" : "Publier une offre"}
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </main>
  );
}
