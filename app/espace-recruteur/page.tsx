import Link from "next/link";
import { redirect } from "next/navigation";
import { Briefcase, Clock, FileText, ShieldAlert, Users } from "lucide-react";
import {
  toggleOfferStatusAction,
  updateApplicationStatusAction,
} from "@/app/espace-recruteur/actions";
import { CreateOfferForm } from "@/components/create-offer-form";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export const instant = false;

export default async function EspaceRecruteurPage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/connexion");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!profile || (profile.role !== "recruiter" && profile.role !== "admin")) {
    return (
      <main className="mx-auto max-w-2xl space-y-4 px-4 py-16 text-center">
        <ShieldAlert className="mx-auto h-10 w-10 text-[#C8102E]" />
        <h1 className="text-2xl font-bold">Espace réservé aux Recruteurs</h1>
        <p className="text-sm text-muted-foreground">
          Votre compte actuel est configuré en tant que Talent.
        </p>
        <Link
          href="/mon-cv"
          className={buttonVariants({
            className: "bg-[#0066CC] text-white hover:bg-[#0052A3]",
          })}
        >
          Aller vers Mon CV
        </Link>
      </main>
    );
  }

  const isApproved =
    profile.recruiter_status === "approved" || profile.role === "admin";

  const { data: offers } = await supabase
    .from("job_offers")
    .select("*")
    .eq("recruiter_id", user.id)
    .order("created_at", { ascending: false });

  const offerList = offers ?? [];
  const offerIds = offerList.map((o) => o.id);

  const { data: applications } =
    offerIds.length > 0
      ? await supabase
          .from("job_applications")
          .select(
            `
            id,
            status,
            cover_note,
            created_at,
            offer_id,
            cv_id,
            job_offers ( id, title ),
            talent_cvs ( id, public_ref, title, location, is_verified )
          `
          )
          .in("offer_id", offerIds)
          .order("created_at", { ascending: false })
      : { data: [] };

  const applicationList = applications ?? [];

  return (
    <main className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6">
      {/* En-tête */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <Badge className="bg-[#C8102E]/10 text-[#C8102E] dark:text-rose-400">
            Espace Membre Recruteur
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight">
            {profile.company_name || "Mon espace recruteur"}
          </h1>
          <p className="text-sm text-muted-foreground">
            Gérez vos annonces d&apos;emploi et les candidatures reçues.
          </p>
        </div>

        <Link
          href="/recruteurs"
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          Rechercher des profils
        </Link>
      </div>

      {/* Statut de validation */}
      {!isApproved && (
        <Card className="border-[#EAB308]/50 bg-[#EAB308]/10">
          <CardContent className="flex items-start gap-3 p-5">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-300" />
            <div className="space-y-1 text-sm">
              <p className="font-semibold">
                {profile.recruiter_status === "rejected"
                  ? "Votre demande recruteur n'a pas été retenue."
                  : "Compte en attente de validation par l'équipe BADOC"}
              </p>
              <p className="text-muted-foreground">
                {profile.recruiter_status === "rejected"
                  ? "Contactez contact@badocdiaspora.org pour plus d'informations."
                  : "Dès que votre organisation sera vérifiée, vous pourrez publier vos offres d'emploi ici."}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Formulaire de publication */}
      {isApproved && (
        <CreateOfferForm defaultCompanyName={profile.company_name ?? ""} />
      )}

      {/* Liste des annonces */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Briefcase className="h-5 w-5 text-[#0066CC]" />
          <h2 className="text-xl font-semibold">
            Mes annonces ({offerList.length})
          </h2>
        </div>

        {offerList.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="py-8 text-center text-sm text-muted-foreground">
              Aucune annonce publiée pour le moment.
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {offerList.map((offer) => (
              <Card key={offer.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge
                      className={
                        offer.status === "open"
                          ? "bg-emerald-600/10 text-emerald-700 dark:text-emerald-400"
                          : "bg-muted text-muted-foreground"
                      }
                    >
                      {offer.status === "open" ? "Ouverte" : "Fermée"}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {offer.contract_type} · {offer.work_mode}
                    </span>
                  </div>
                  <CardTitle className="pt-1 text-base">{offer.title}</CardTitle>
                  <p className="text-xs text-muted-foreground">
                    {offer.company_name} · {offer.location}
                  </p>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2 pt-2">
                  <form action={toggleOfferStatusAction}>
                    <input type="hidden" name="offerId" value={offer.id} />
                    <input
                      type="hidden"
                      name="nextStatus"
                      value={offer.status === "open" ? "closed" : "open"}
                    />
                    <Button type="submit" size="sm" variant="outline">
                      {offer.status === "open"
                        ? "Fermer l'annonce"
                        : "Rouvrir l'annonce"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Candidatures reçues */}
      <section className="space-y-4 border-t pt-8">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-[#C8102E]" />
          <h2 className="text-xl font-semibold">
            Candidatures reçues ({applicationList.length})
          </h2>
        </div>

        {applicationList.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="py-8 text-center text-sm text-muted-foreground">
              Aucune candidature reçue pour le moment.
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {applicationList.map((app) => {
              const cv = Array.isArray(app.talent_cvs)
                ? app.talent_cvs[0]
                : app.talent_cvs;
              const offer = Array.isArray(app.job_offers)
                ? app.job_offers[0]
                : app.job_offers;

              return (
                <Card key={app.id}>
                  <CardHeader className="pb-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-medium text-[#0066CC]">
                          Offre : {offer?.title ?? "Annonce"}
                        </p>
                        <CardTitle className="text-base">
                          {cv?.title ?? "Profil talent"} (
                          {cv?.public_ref ?? "—"})
                        </CardTitle>
                        <p className="text-xs text-muted-foreground">
                          {cv?.location ?? ""}
                        </p>
                      </div>
                      <Badge variant="outline">
                        {app.status === "shortlisted"
                          ? "Retenu"
                          : app.status === "reviewed"
                            ? "En cours d'étude"
                            : app.status === "rejected"
                              ? "Non retenu"
                              : "Nouvelle"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {app.cover_note && (
                      <p className="rounded-md bg-muted/40 p-3 text-sm text-muted-foreground">
                        {app.cover_note}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-2">
                      {cv?.id && (
                        <Link
                          href={`/recruteurs/${cv.id}`}
                          className={buttonVariants({
                            size: "sm",
                            className:
                              "bg-[#0066CC] text-white hover:bg-[#0052A3]",
                          })}
                        >
                          <FileText className="mr-1.5 h-4 w-4" />
                          Consulter le CV
                        </Link>
                      )}

                      <form action={updateApplicationStatusAction}>
                        <input
                          type="hidden"
                          name="applicationId"
                          value={app.id}
                        />
                        <input type="hidden" name="status" value="reviewed" />
                        <Button type="submit" size="sm" variant="outline">
                          À l&apos;étude
                        </Button>
                      </form>

                      <form action={updateApplicationStatusAction}>
                        <input
                          type="hidden"
                          name="applicationId"
                          value={app.id}
                        />
                        <input
                          type="hidden"
                          name="status"
                          value="shortlisted"
                        />
                        <Button type="submit" size="sm" variant="outline">
                          Retenir
                        </Button>
                      </form>

                      <form action={updateApplicationStatusAction}>
                        <input
                          type="hidden"
                          name="applicationId"
                          value={app.id}
                        />
                        <input type="hidden" name="status" value="rejected" />
                        <Button type="submit" size="sm" variant="ghost">
                          Refuser
                        </Button>
                      </form>
                    </div>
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
