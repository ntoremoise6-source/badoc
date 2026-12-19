import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import {
  toggleCvVerifiedAction,
  updateDocumentStatusAction,
  updateRecruiterStatusAction,
} from "@/app/admin/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export const instant = false;

const GLASS_LIGHT =
  "border border-slate-200/80 bg-white/75 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_10px_30px_-15px_rgba(11,37,69,0.12)] dark:border-white/10 dark:bg-slate-900/55 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_14px_34px_-16px_rgba(0,0,0,0.5)]";

const DOC_TYPE_LABELS: Record<string, string> = {
  diploma: "Diplôme",
  certification: "Certification",
  reference: "Attestation / Référence",
  id_document: "Pièce d'identité",
  other: "Autre justificatif",
};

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

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  const admin = createClient(supabaseUrl!, serviceRoleKey!);

  const [
    { data: recruiters, error: recruitersError },
    { data: cvs, error: cvsError },
    { data: rawDocs, error: docsError },
  ] = await Promise.all([
    admin
      .from("profiles")
      .select("*")
      .eq("role", "recruiter")
      .order("created_at", { ascending: false }),
    admin
      .from("talent_cvs")
      .select("id, user_id, public_ref, title, location, visibility, is_verified")
      .order("updated_at", { ascending: false }),
    admin
      .from("cv_documents")
      .select("id, user_id, doc_type, label, storage_path, status, created_at")
      .order("created_at", { ascending: false }),
  ]);

  const loadErrors = [
    recruitersError ? `Recruteurs : ${recruitersError.message}` : null,
    cvsError ? `CV Talents : ${cvsError.message}` : null,
    docsError ? `Justificatifs : ${docsError.message}` : null,
  ].filter((msg): msg is string => Boolean(msg));

  const recruiterList = recruiters ?? [];
  const cvList = cvs ?? [];
  const cvByUserId = new Map(cvList.map((cv) => [cv.user_id, cv]));

  const docList = await Promise.all(
    (rawDocs ?? []).map(async (doc) => {
      const { data } = await admin.storage
        .from("cv-documents")
        .createSignedUrl(doc.storage_path, 600);

      return {
        ...doc,
        signed_url: data?.signedUrl ?? null,
        owner_cv: cvByUserId.get(doc.user_id) ?? null,
      };
    })
  );

  const pendingRecruiters = recruiterList.filter(
    (r) => r.recruiter_status === "pending"
  ).length;
  const pendingDocs = docList.filter((d) => d.status === "pending").length;
  const verifiedCvs = cvList.filter((c) => c.is_verified).length;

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
            stroke="#38BDF8"
            strokeWidth="1.2"
            strokeOpacity="0.28"
          />
          <circle cx="1180" cy="80" r="3" fill="#EAB308" fillOpacity="0.7" />
        </svg>

        <div className="relative mx-auto max-w-5xl space-y-5 px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <Badge className="rounded-full bg-[#C8102E] px-3.5 py-1 text-xs font-bold text-white">
                Administration BADOC
              </Badge>
              <h1 className="text-3xl font-extrabold tracking-tight text-white">
                Validation des comptes &amp; profils
              </h1>
              <p className="text-sm text-blue-100/85">
                Approuvez les entreprises recruteuses, vérifiez les justificatifs
                et certifiez les CV.
              </p>
            </div>
            <Link
              href="/mot-de-passe"
              className="inline-flex h-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 px-4 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
            >
              Changer mon mot de passe
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-white/12 bg-white/7 px-4 py-3 backdrop-blur-md">
              <p className="text-2xl font-extrabold text-white">
                {recruiterList.length}
              </p>
              <p className="text-xs text-blue-100/80">Recruteurs inscrits</p>
            </div>
            <div className="rounded-2xl border border-white/12 bg-white/7 px-4 py-3 backdrop-blur-md">
              <p className="text-2xl font-extrabold text-[#EAB308]">
                {pendingRecruiters + pendingDocs}
              </p>
              <p className="text-xs text-blue-100/80">
                En attente ({pendingRecruiters} recr. · {pendingDocs} doc.)
              </p>
            </div>
            <div className="rounded-2xl border border-white/12 bg-white/7 px-4 py-3 backdrop-blur-md">
              <p className="text-2xl font-extrabold text-white">
                {cvList.length}
              </p>
              <p className="text-xs text-blue-100/80">Profils Talents</p>
            </div>
            <div className="rounded-2xl border border-white/12 bg-white/7 px-4 py-3 backdrop-blur-md">
              <p className="text-2xl font-extrabold text-emerald-400">
                {verifiedCvs}
              </p>
              <p className="text-xs text-blue-100/80">CV vérifiés</p>
            </div>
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
        {/* Bandeau d'erreur explicite si une requête Supabase échoue */}
        {loadErrors.length > 0 && (
          <div className="rounded-2xl border border-[#C8102E]/35 bg-[#C8102E]/10 p-4 text-sm text-[#C8102E] dark:text-rose-300">
            <p className="flex items-center gap-2 font-semibold">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              Erreur de chargement Supabase (vérifie SUPABASE_SERVICE_ROLE_KEY
              et les colonnes en base)
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-6 text-xs">
              {loadErrors.map((err) => (
                <li key={err}>{err}</li>
              ))}
            </ul>
          </div>
        )}

        {/* 1. Validation des recruteurs */}
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/25">
              <Building2 className="h-4 w-4" />
            </span>
            <h2 className="text-xl font-bold text-foreground">
              Recruteurs ({recruiterList.length})
            </h2>
          </div>

          {recruiterList.length === 0 ? (
            <div
              className={`rounded-2xl p-8 text-center text-sm text-muted-foreground ${GLASS_LIGHT}`}
            >
              Aucun compte recruteur inscrit pour le moment.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {recruiterList.map((rec) => (
                <div key={rec.id} className={`rounded-2xl p-5 ${GLASS_LIGHT}`}>
                  <div className="space-y-2 pb-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-foreground">
                        {rec.company_name || "Organisation sans nom"}
                      </h3>
                      {rec.recruiter_status === "approved" && (
                        <Badge className="gap-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Validé
                        </Badge>
                      )}
                      {rec.recruiter_status === "pending" && (
                        <Badge className="gap-1 rounded-full bg-[#EAB308]/20 text-amber-800 dark:text-amber-300">
                          <Clock className="h-3.5 w-3.5" />
                          En attente
                        </Badge>
                      )}
                      {rec.recruiter_status === "rejected" && (
                        <Badge className="gap-1 rounded-full bg-[#C8102E]/12 text-[#C8102E] dark:text-rose-400">
                          <XCircle className="h-3.5 w-3.5" />
                          Refusé
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {rec.full_name} · {rec.email}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {rec.company_website && (
                      <a
                        href={rec.company_website}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#0066CC] hover:underline dark:text-sky-400"
                      >
                        {rec.company_website}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}

                    <div className="flex flex-wrap gap-2">
                      {rec.recruiter_status !== "approved" && (
                        <form action={updateRecruiterStatusAction}>
                          <input
                            type="hidden"
                            name="profileId"
                            value={rec.id}
                          />
                          <input type="hidden" name="status" value="approved" />
                          <button
                            type="submit"
                            className="inline-flex h-9 items-center justify-center rounded-xl bg-[#0066CC] px-4 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#0052A3]"
                          >
                            Approuver
                          </button>
                        </form>
                      )}
                      {rec.recruiter_status !== "rejected" && (
                        <form action={updateRecruiterStatusAction}>
                          <input
                            type="hidden"
                            name="profileId"
                            value={rec.id}
                          />
                          <input type="hidden" name="status" value="rejected" />
                          <Button type="submit" size="sm" variant="outline">
                            Refuser
                          </Button>
                        </form>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 2. Validation des justificatifs (cv_documents) */}
        <section className="space-y-4 border-t border-slate-200/80 pt-8 dark:border-white/10">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/25">
              <FileText className="h-4 w-4" />
            </span>
            <h2 className="text-xl font-bold text-foreground">
              Justificatifs ({docList.length})
            </h2>
          </div>

          {docList.length === 0 ? (
            <div
              className={`rounded-2xl p-8 text-center text-sm text-muted-foreground ${GLASS_LIGHT}`}
            >
              Aucun justificatif déposé pour le moment.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {docList.map((doc) => {
                const isApproved =
                  doc.status === "approved" || doc.status === "verified";
                const isRejected = doc.status === "rejected";

                return (
                  <div
                    key={doc.id}
                    className={`rounded-2xl p-5 ${GLASS_LIGHT}`}
                  >
                    <div className="space-y-2 pb-3">
                      <div className="flex items-center justify-between gap-2">
                        <Badge
                          variant="outline"
                          className="rounded-full text-xs font-semibold"
                        >
                          {DOC_TYPE_LABELS[doc.doc_type] ?? doc.doc_type}
                        </Badge>
                        {isApproved && (
                          <Badge className="gap-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Validé
                          </Badge>
                        )}
                        {!isApproved && !isRejected && (
                          <Badge className="gap-1 rounded-full bg-[#EAB308]/20 text-amber-800 dark:text-amber-300">
                            <Clock className="h-3.5 w-3.5" />
                            En attente
                          </Badge>
                        )}
                        {isRejected && (
                          <Badge className="gap-1 rounded-full bg-[#C8102E]/12 text-[#C8102E] dark:text-rose-400">
                            <XCircle className="h-3.5 w-3.5" />
                            Refusé
                          </Badge>
                        )}
                      </div>
                      <h3 className="text-base font-bold text-foreground">
                        {doc.label}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {doc.owner_cv
                          ? `${doc.owner_cv.public_ref} · ${doc.owner_cv.title}`
                          : "CV associé non trouvé"}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {doc.signed_url && (
                        <a
                          href={doc.signed_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-slate-300/80 bg-white/60 px-3 text-xs font-semibold text-foreground transition-colors hover:border-[#0066CC]/50 hover:text-[#0066CC] dark:border-white/15 dark:bg-white/5 dark:hover:text-sky-400"
                        >
                          Ouvrir
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}

                      {!isApproved && (
                        <form action={updateDocumentStatusAction}>
                          <input
                            type="hidden"
                            name="documentId"
                            value={doc.id}
                          />
                          <input type="hidden" name="status" value="approved" />
                          <button
                            type="submit"
                            className="inline-flex h-9 items-center justify-center rounded-xl bg-[#0066CC] px-4 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#0052A3]"
                          >
                            Valider
                          </button>
                        </form>
                      )}

                      {!isRejected && (
                        <form action={updateDocumentStatusAction}>
                          <input
                            type="hidden"
                            name="documentId"
                            value={doc.id}
                          />
                          <input type="hidden" name="status" value="rejected" />
                          <Button type="submit" size="sm" variant="outline">
                            Refuser
                          </Button>
                        </form>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* 3. Certification des CV Talents */}
        <section className="space-y-4 border-t border-slate-200/80 pt-8 dark:border-white/10">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/25">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <h2 className="text-xl font-bold text-foreground">
              Profils Talents ({cvList.length})
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {cvList.map((cv) => (
              <div key={cv.id} className={`rounded-2xl p-5 ${GLASS_LIGHT}`}>
                <div className="space-y-2 pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge
                      variant="outline"
                      className="rounded-full font-semibold tracking-wide"
                    >
                      {cv.public_ref} · {cv.visibility}
                    </Badge>
                    {cv.is_verified ? (
                      <Badge className="rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                        Vérifié
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="rounded-full">
                        Non vérifié
                      </Badge>
                    )}
                  </div>
                  <h3 className="pt-1 text-base font-bold text-foreground">
                    {cv.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">{cv.location}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <form action={toggleCvVerifiedAction}>
                    <input type="hidden" name="cvId" value={cv.id} />
                    <input
                      type="hidden"
                      name="nextVerified"
                      value={cv.is_verified ? "false" : "true"}
                    />
                    {cv.is_verified ? (
                      <Button type="submit" size="sm" variant="outline">
                        Retirer le badge
                      </Button>
                    ) : (
                      <button
                        type="submit"
                        className="inline-flex h-9 items-center justify-center rounded-xl bg-[#0066CC] px-4 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#0052A3]"
                      >
                        Valider le profil
                      </button>
                    )}
                  </form>

                  {cv.visibility !== "private" && (
                    <Link
                      href={`/recruteurs/${cv.id}`}
                      className="inline-flex h-9 items-center justify-center rounded-xl px-3 text-xs font-semibold text-[#0066CC] transition-colors hover:bg-[#0066CC]/10 dark:text-sky-400"
                    >
                      Voir le CV
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
