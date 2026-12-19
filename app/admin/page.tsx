import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import {
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import {
  toggleCvVerifiedAction,
  updateRecruiterStatusAction,
} from "@/app/admin/actions";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export const instant = false;

export default async function AdminPage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/connexion");
  }

  const { data: myProfile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (myProfile?.role !== "admin") {
    redirect("/");
  }

  const admin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const [{ data: recruiters }, { data: cvs }] = await Promise.all([
    admin
      .from("profiles")
      .select("*")
      .eq("role", "recruiter")
      .order("created_at", { ascending: false }),
    admin
      .from("talent_cvs")
      .select("id, public_ref, title, location, visibility, is_verified")
      .order("updated_at", { ascending: false }),
  ]);

  const recruiterList = recruiters ?? [];
  const cvList = cvs ?? [];

  return (
    <main className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6">
      <div className="space-y-2">
        <Badge className="bg-[#C8102E]/10 text-[#C8102E] dark:text-rose-400">
          Administration BADOC
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight">
          Validation des comptes &amp; profils
        </h1>
        <p className="text-sm text-muted-foreground">
          Approuvez les entreprises recruteuses et certifiez les CV vérifiés.
        </p>
      </div>

      {/* 1. Validation des recruteurs */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Building2 className="h-5 w-5 text-[#0066CC]" />
          <h2 className="text-xl font-semibold">
            Recruteurs ({recruiterList.length})
          </h2>
        </div>

        {recruiterList.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="py-8 text-center text-sm text-muted-foreground">
              Aucun compte recruteur inscrit pour le moment.
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {recruiterList.map((rec) => (
              <Card key={rec.id}>
                <CardHeader className="space-y-2 pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-base">
                      {rec.company_name || "Organisation sans nom"}
                    </CardTitle>
                    {rec.recruiter_status === "approved" && (
                      <Badge className="gap-1 bg-emerald-600/10 text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Validé
                      </Badge>
                    )}
                    {rec.recruiter_status === "pending" && (
                      <Badge className="gap-1 bg-[#EAB308]/20 text-amber-800 dark:text-amber-300">
                        <Clock className="h-3.5 w-3.5" />
                        En attente
                      </Badge>
                    )}
                    {rec.recruiter_status === "rejected" && (
                      <Badge className="gap-1 bg-[#C8102E]/10 text-[#C8102E]">
                        <XCircle className="h-3.5 w-3.5" />
                        Refusé
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {rec.full_name} · {rec.email}
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {rec.company_website && (
                    <a
                      href={rec.company_website}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#0066CC] hover:underline"
                    >
                      {rec.company_website}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {rec.recruiter_status !== "approved" && (
                      <form action={updateRecruiterStatusAction}>
                        <input type="hidden" name="profileId" value={rec.id} />
                        <input type="hidden" name="status" value="approved" />
                        <Button
                          type="submit"
                          size="sm"
                          className="bg-[#0066CC] text-white hover:bg-[#0052A3]"
                        >
                          Approuver
                        </Button>
                      </form>
                    )}
                    {rec.recruiter_status !== "rejected" && (
                      <form action={updateRecruiterStatusAction}>
                        <input type="hidden" name="profileId" value={rec.id} />
                        <input type="hidden" name="status" value="rejected" />
                        <Button type="submit" size="sm" variant="outline">
                          Refuser
                        </Button>
                      </form>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* 2. Certification des CV Talents */}
      <section className="space-y-4 border-t pt-8">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-[#0066CC]" />
          <h2 className="text-xl font-semibold">
            Profils Talents ({cvList.length})
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {cvList.map((cv) => (
            <Card key={cv.id}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="outline" className="font-semibold tracking-wide">
                    {cv.public_ref} · {cv.visibility}
                  </Badge>
                  {cv.is_verified ? (
                    <Badge className="bg-emerald-600/10 text-emerald-700 dark:text-emerald-400">
                      Vérifié
                    </Badge>
                  ) : (
                    <Badge variant="secondary">Non vérifié</Badge>
                  )}
                </div>
                <CardTitle className="pt-1 text-base">{cv.title}</CardTitle>
                <p className="text-xs text-muted-foreground">{cv.location}</p>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-2 pt-2">
                <form action={toggleCvVerifiedAction}>
                  <input type="hidden" name="cvId" value={cv.id} />
                  <input
                    type="hidden"
                    name="nextVerified"
                    value={cv.is_verified ? "false" : "true"}
                  />
                  <Button
                    type="submit"
                    size="sm"
                    variant={cv.is_verified ? "outline" : "default"}
                    className={
                      cv.is_verified
                        ? ""
                        : "bg-[#0066CC] text-white hover:bg-[#0052A3]"
                    }
                  >
                    {cv.is_verified ? "Retirer le badge" : "Valider le profil"}
                  </Button>
                </form>

                {cv.visibility !== "private" && (
                  <Link
                    href={`/recruteurs/${cv.id}`}
                    className={buttonVariants({
                      variant: "ghost",
                      size: "sm",
                    })}
                  >
                    Voir le CV
                  </Link>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
