"use client";

import Link from "next/link";
import { Briefcase, Building2, MapPin, Search } from "lucide-react";
import { ApplyOfferButton } from "@/components/apply-offer-button";
import { useLanguage } from "@/components/language-provider";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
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
    <main className="bg-background">
      {/* En-tête & recherche */}
      <section className="border-b bg-linear-to-b from-[#0066CC]/10 via-background to-background">
        <div className="mx-auto max-w-5xl space-y-5 px-4 py-14 sm:px-6">
          <Badge className="bg-[#EAB308]/15 text-amber-800 dark:text-amber-300">
            {isEn ? "BADOC Opportunities" : "Opportunités BADOC"}
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {isEn ? "Jobs & missions" : "Offres d'emploi & missions"}
          </h1>
          <p className="max-w-2xl text-muted-foreground">
            {isEn
              ? "Apply in one click with your BADOC CV to verified companies, NGOs, and institutions."
              : "Postulez en un clic avec votre CV BADOC auprès d'entreprises, ONG et institutions vérifiées."}
          </p>

          <form method="GET" className="flex max-w-xl gap-2 pt-2">
            <Input
              name="q"
              defaultValue={keyword}
              placeholder={
                isEn
                  ? "Role, company or city (e.g. Bukavu, Data Analyst...)"
                  : "Poste, entreprise ou ville (ex: Bukavu, Data Analyst...)"
              }
            />
            <Button
              type="submit"
              className="bg-[#0066CC] text-white hover:bg-[#0052A3]"
            >
              <Search className="mr-2 h-4 w-4" />
              {isEn ? "Search" : "Rechercher"}
            </Button>
          </form>
        </div>
      </section>

      {/* Liste des offres */}
      <section className="mx-auto max-w-5xl space-y-6 px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">
              {offers.length}
            </span>{" "}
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
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              {isEn ? "Reset" : "Réinitialiser"}
            </Link>
          )}
        </div>

        {offers.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="py-10 text-center text-sm text-muted-foreground">
              {isEn
                ? "No published job offer matches your search yet."
                : "Aucune offre publiée ne correspond à votre recherche pour le moment."}
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-5">
            {offers.map((offer) => {
              const skills = offer.required_skills ?? [];
              return (
                <Card key={offer.id} className="border-border/80">
                  <CardHeader className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge
                        variant="outline"
                        className="border-[#0066CC]/30 bg-[#0066CC]/10 text-[#0066CC]"
                      >
                        <Briefcase className="mr-1.5 h-3.5 w-3.5" />
                        {offer.contract_type} · {offer.work_mode}
                      </Badge>
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5 text-[#C8102E]" />
                        {offer.location}
                      </span>
                    </div>

                    <CardTitle className="text-xl">{offer.title}</CardTitle>

                    <p className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                      <Building2 className="h-4 w-4" />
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
                          <Badge key={skill} variant="secondary">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    )}

                    <ApplyOfferButton
                      offerId={offer.id}
                      isLoggedIn={isLoggedIn}
                      alreadyApplied={appliedSet.has(offer.id)}
                    />
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
