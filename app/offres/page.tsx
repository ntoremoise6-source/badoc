import Link from "next/link";
import { Briefcase, Building2, MapPin, Search } from "lucide-react";
import { ApplyOfferButton } from "@/components/apply-offer-button";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export const instant = false;

type SearchParams = Promise<{ q?: string }>;

export default async function OffresPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { q } = await searchParams;
  const keyword = (q ?? "").trim();

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let query = supabase
    .from("job_offers")
    .select("*")
    .eq("status", "open")
    .order("created_at", { ascending: false });

  if (keyword) {
    query = query.or(
      `title.ilike.%${keyword}%,company_name.ilike.%${keyword}%,location.ilike.%${keyword}%`
    );
  }

  const { data: offers } = await query;
  const offerList = offers ?? [];

  let appliedOfferIds = new Set<string>();
  if (user) {
    const { data: myApps } = await supabase
      .from("job_applications")
      .select("offer_id")
      .eq("talent_user_id", user.id);

    appliedOfferIds = new Set((myApps ?? []).map((a) => a.offer_id));
  }

  return (
    <main className="bg-background">
      {/* En-tête & recherche */}
      <section className="border-b bg-linear-to-b from-[#0066CC]/10 via-background to-background">
        <div className="mx-auto max-w-5xl space-y-5 px-4 py-14 sm:px-6">
          <Badge className="bg-[#EAB308]/15 text-amber-800 dark:text-amber-300">
            Opportunités BADOC
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Offres d&apos;emploi &amp; missions
          </h1>
          <p className="max-w-2xl text-muted-foreground">
            Postulez en un clic avec votre CV BADOC auprès d&apos;entreprises,
            ONG et institutions vérifiées.
          </p>

          <form method="GET" className="flex max-w-xl gap-2 pt-2">
            <Input
              name="q"
              defaultValue={keyword}
              placeholder="Poste, entreprise ou ville (ex: Bukavu, Data Analyst...)"
            />
            <Button
              type="submit"
              className="bg-[#0066CC] text-white hover:bg-[#0052A3]"
            >
              <Search className="mr-2 h-4 w-4" />
              Rechercher
            </Button>
          </form>
        </div>
      </section>

      {/* Liste des offres */}
      <section className="mx-auto max-w-5xl space-y-6 px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">
              {offerList.length}
            </span>{" "}
            offre(s) ouverte(s)
            {keyword ? ` pour « ${keyword} »` : ""}
          </p>
          {keyword && (
            <Link
              href="/offres"
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              Réinitialiser
            </Link>
          )}
        </div>

        {offerList.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="py-10 text-center text-sm text-muted-foreground">
              Aucune offre publiée ne correspond à votre recherche pour le
              moment.
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-5">
            {offerList.map((offer) => {
              const skills = (offer.required_skills ?? []) as string[];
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
                      isLoggedIn={Boolean(user)}
                      alreadyApplied={appliedOfferIds.has(offer.id)}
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
