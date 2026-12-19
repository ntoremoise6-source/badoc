import Link from "next/link";
import { redirect } from "next/navigation";
import { Briefcase, Clock, FileText, ShieldAlert, Users } from "lucide-react";
import {
  toggleOfferStatusAction,
  updateApplicationStatusAction,
} from "@/app/espace-recruteur/actions";
import { CreateOfferForm } from "@/components/create-offer-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export const instant = false;

const GLASS_LIGHT =
  "border border-slate-200/80 bg-white/75 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_10px_30px_-15px_rgba(11,37,69,0.12)] dark:border-white/10 dark:bg-slate-900/55 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_14px_34px_-16px_rgba(0,0,0,0.5)]";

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
          className="inline-flex h-10 items-center justify-center rounded-xl bg-[#0066CC] px-5 text-sm font-semibold text-white shadow-md shadow-[#0066CC]/25 transition-colors hover:bg-[#0052A3]"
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
    <main className="overflow-x-clip bg-slate-50 dark:bg-slate-950/90">
      {/* En-tête atmosphérique #0B2545 */}
      <section className="relative overflow-hidden bg-[#0B2545] py-12 text-white">
        <div className="pointer-events-none absolute -top-20 -left-20 h-64 w-64 rounded-full bg-[#C8102E]/26 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 -bottom-16 h-64 w-64 rounded-full bg-[#0066CC]/30 blur-3xl" />
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1440 220"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-60 180 C 340 40, 760 220, 1180 80 C 1320 35, 1420 65, 1500 30"
            stroke="#EAB308"
            strokeWidth="1.2"
            strokeOpacity="0.28"
          />
          <circle cx="1180" cy="80" r="3" fill="#EAB308" fillOpacity="0.7" />
        </svg>

        <div className="relative mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <div className="space-y-2">
            <Badge className="rounded-full bg-[#EAB308] px-3.5 py-1 text-xs font-bold text-slate-950">
              Espace Membre Recruteur
            </Badge>
            <h1 className="text-3xl font-extrabold tracking-tight text-white">
              {profile.company_name || "Mon espace recruteur"}
            </h1>
            <p className="text-sm text-blue-100/85">
              Gérez vos annonces d&apos;emploi et les candidatures reçues.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/mot-de-passe"
              className="inline-flex h-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 px-4 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
            >
              Changer mon mot de passe
            </Link>
            <Link
              href="/recruteurs"
              className="inline-flex h-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
            >
              Rechercher des profils
            </Link>
          </div>
        </div>
      </section>

      {/* Ligne tricolore BADOC */}
      <div className="grid h-1 w-full grid-cols-3">
        <div className="bg-[#0066CC]" />
        <div className="bg-[#EAB308]" />
        <div className="bg-[#C8102E]" />
      </div>

      <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6">
        {/* Statut de validation */}
        {!isApproved && (
          <div className="flex items-start gap-3 rounded-2xl border border-[#EAB308]/40 bg-[#EAB308]/12 p-5 backdrop-blur-md">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-300" />
            <div className="space-y-1 text-sm">
              <p className="font-bold text-foreground">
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
          </div>
        )}

        {/* Formulaire de publication */}
        {isApproved && (
          <CreateOfferForm defaultCompanyName={profile.company_name ?? ""} />
        )}

        {/* Liste des annonces */}
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/25">
              <Briefcase className="h-4 w-4" />
            </span>
            <h2 className="text-xl font-bold text-foreground">
              Mes annonces ({offerList.length})
            </h2>
          </div>

          {offerList.length === 0 ? (
            <div
              className={`rounded-2xl p-8 text-center text-sm text-muted-foreground ${GLASS_LIGHT}`}
            >
              Aucune annonce publiée pour le moment.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {offerList.map((offer) => (
                <div key={offer.id} className={`rounded-2xl p-5 ${GLASS_LIGHT}`}>
                  <div className="space-y-2 pb-3">
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        className={
                          offer.status === "open"
                            ? "rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                            : "rounded-full bg-muted text-muted-foreground"
                        }
                      >
                        {offer.status === "open" ? "Ouverte" : "Fermée"}
                      </Badge>
                      <span className="text-xs font-medium text-muted-foreground">
                        {offer.contract_type} · {offer.work_mode}
                      </span>
                    </div>
                    <h3 className="pt-1 text-base font-bold text-foreground">
                      {offer.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {offer.company_name} · {offer.location}
                    </p>
                    {(offer.required_degree ||
                      offer.experience_level ||
                      (Array.isArray(offer.languages) &&
                        offer.languages.length > 0)) && (
                      <p className="text-xs text-muted-foreground">
                        {[
                          offer.required_degree,
                          offer.experience_level,
                          Array.isArray(offer.languages) &&
                          offer.languages.length > 0
                            ? offer.languages.join(", ")
                            : null,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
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
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Candidatures reçues */}
        <section className="space-y-4 border-t border-slate-200/80 pt-8 dark:border-white/10">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/25">
              <Users className="h-4 w-4" />
            </span>
            <h2 className="text-xl font-bold text-foreground">
              Candidatures reçues ({applicationList.length})
            </h2>
          </div>

          {applicationList.length === 0 ? (
            <div
              className={`rounded-2xl p-8 text-center text-sm text-muted-foreground ${GLASS_LIGHT}`}
            >
              Aucune candidature reçue pour le moment.
            </div>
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
                  <div key={app.id} className={`rounded-2xl p-5 ${GLASS_LIGHT}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                      <div>
                        <p className="text-xs font-semibold text-[#0066CC] dark:text-sky-400">
                          Offre : {offer?.title ?? "Annonce"}
                        </p>
                        <h3 className="text-base font-bold text-foreground">
                          {cv?.title ?? "Profil talent"} (
                          {cv?.public_ref ?? "—"})
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {cv?.location ?? ""}
                        </p>
                      </div>
                      <Badge
                        variant="outline"
                        className="rounded-full font-semibold"
                      >
                        {app.status === "shortlisted"
                          ? "Retenu"
                          : app.status === "reviewed"
                            ? "En cours d'étude"
                            : app.status === "rejected"
                              ? "Non retenu"
                              : "Nouvelle"}
                      </Badge>
                    </div>

                    <div className="space-y-3">
                      {app.cover_note && (
                        <p className="rounded-xl bg-slate-100/80 p-3 text-sm text-muted-foreground dark:bg-white/5">
                          {app.cover_note}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-2">
                        {cv?.id && (
                          <Link
                            href={`/recruteurs/${cv.id}`}
                            className="inline-flex h-9 items-center justify-center rounded-xl bg-[#0066CC] px-4 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#0052A3]"
                          >
                            <FileText className="mr-1.5 h-3.5 w-3.5" />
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
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
