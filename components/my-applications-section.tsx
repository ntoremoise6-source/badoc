import Link from "next/link";
import { Briefcase, Building2, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createServerSupabaseClient } from "@/lib/supabase-server";

const STATUS_STYLES: Record<string, { label: string; className: string }> = {
  pending: {
    label: "En attente",
    className: "bg-[#EAB308]/20 text-amber-800 dark:text-amber-300",
  },
  reviewed: {
    label: "À l'étude",
    className: "bg-[#0066CC]/15 text-[#0066CC] dark:text-blue-300",
  },
  shortlisted: {
    label: "Retenue",
    className: "bg-emerald-600/15 text-emerald-700 dark:text-emerald-400",
  },
  rejected: {
    label: "Non retenue",
    className: "bg-[#C8102E]/10 text-[#C8102E] dark:text-rose-400",
  },
};

export async function MyApplicationsSection() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: applications } = await supabase
    .from("job_applications")
    .select(
      `
      id,
      status,
      cover_note,
      created_at,
      job_offers ( id, title, company_name, location, contract_type )
    `
    )
    .eq("talent_user_id", user.id)
    .order("created_at", { ascending: false });

  const list = applications ?? [];

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Briefcase className="h-5 w-5 text-[#0066CC]" />
          Mes candidatures ({list.length})
        </CardTitle>
        <Link
          href="/offres"
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          Voir les offres
        </Link>
      </CardHeader>

      <CardContent className="space-y-3">
        {list.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Vous n&apos;avez pas encore postulé à une offre d&apos;emploi.
          </p>
        ) : (
          list.map((app) => {
            const offer = Array.isArray(app.job_offers)
              ? app.job_offers[0]
              : app.job_offers;
            const status =
              STATUS_STYLES[app.status] ?? STATUS_STYLES.pending;

            return (
              <div
                key={app.id}
                className="space-y-2 rounded-lg border bg-muted/20 p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold">
                      {offer?.title ?? "Offre d'emploi"}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      {offer?.company_name && (
                        <span className="flex items-center gap-1">
                          <Building2 className="h-3.5 w-3.5" />
                          {offer.company_name}
                        </span>
                      )}
                      {offer?.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-[#C8102E]" />
                          {offer.location}
                        </span>
                      )}
                      {offer?.contract_type && (
                        <span>{offer.contract_type}</span>
                      )}
                    </div>
                  </div>
                  <Badge className={status.className}>{status.label}</Badge>
                </div>

                {app.cover_note && (
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    « {app.cover_note} »
                  </p>
                )}
              </div>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
