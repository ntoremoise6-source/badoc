import Link from "next/link";
import { redirect } from "next/navigation";
import { Check, Mail } from "lucide-react";
import { markMessageReadAction } from "@/app/mon-cv/actions";
import { CvBuilderForm, type TalentCv } from "@/components/cv-builder-form";
import {
  CvDocumentsSection,
  type CvDocumentItem,
} from "@/components/cv-documents-section";
import { MyApplicationsSection } from "@/components/my-applications-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export const instant = false;

type ContactMessage = {
  id: string;
  sender_name: string;
  sender_org: string;
  sender_email: string;
  message: string;
  is_read: boolean;
  created_at: string;
};

const GLASS_LIGHT =
  "border border-slate-200/80 bg-white/75 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_10px_30px_-15px_rgba(11,37,69,0.12)] dark:border-white/10 dark:bg-slate-900/55 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_14px_34px_-16px_rgba(0,0,0,0.5)]";

export default async function MonCvPage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/connexion");
  }

  const { data: cv } = await supabase
    .from("talent_cvs")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle<TalentCv>();

  const { data: messages } = await supabase
    .from("contact_messages")
    .select("*")
    .eq("talent_user_id", user.id)
    .order("created_at", { ascending: false })
    .returns<ContactMessage[]>();

  const unreadCount = (messages ?? []).filter((m) => !m.is_read).length;

  const { data: rawDocs } = await supabase
    .from("cv_documents")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const documents: CvDocumentItem[] = await Promise.all(
    (rawDocs ?? []).map(async (doc) => {
      const { data } = await supabase.storage
        .from("cv-documents")
        .createSignedUrl(doc.storage_path, 600);

      return {
        id: doc.id,
        doc_type: doc.doc_type,
        label: doc.label,
        storage_path: doc.storage_path,
        status: doc.status,
        signed_url: data?.signedUrl ?? null,
      };
    })
  );

  return (
    <main className="overflow-x-clip bg-slate-50 dark:bg-slate-950/90">
      {/* En-tête atmosphérique #0B2545 */}
      <section className="relative overflow-hidden bg-[#0B2545] py-12 text-white">
        <div className="pointer-events-none absolute -top-20 -left-20 h-64 w-64 rounded-full bg-[#0066CC]/32 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 -bottom-16 h-64 w-64 rounded-full bg-[#EAB308]/16 blur-3xl" />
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

        <div className="relative mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <div className="space-y-2">
            <Badge className="rounded-full bg-[#0066CC] px-3.5 py-1 text-xs font-semibold text-white">
              Espace Talent
            </Badge>
            <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Mon CV — {user.user_metadata?.first_name ?? user.email}
            </h1>
            <p className="text-sm text-blue-100/85">
              Gérez votre parcours, vos justificatifs et vos messages recruteurs.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {unreadCount > 0 && (
              <Badge className="rounded-full bg-[#C8102E] px-3.5 py-1 text-xs font-bold text-white shadow-md shadow-[#C8102E]/30">
                {unreadCount} nouveau(x) message(s)
              </Badge>
            )}
            <Link
              href="/mot-de-passe"
              className="inline-flex h-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 px-4 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
            >
              Changer mon mot de passe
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

      {/* Corps */}
      <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-10 sm:px-6">
        {/* Boîte de réception des recruteurs */}
        <section className={`rounded-2xl p-6 ${GLASS_LIGHT}`}>
          <h2 className="mb-4 flex items-center gap-2.5 text-lg font-bold text-foreground">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/25">
              <Mail className="h-4 w-4" />
            </span>
            Messages des recruteurs
          </h2>

          <div className="space-y-3">
            {!messages || messages.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Aucun message reçu pour le moment.
              </p>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`space-y-2 rounded-xl border p-4 text-sm ${
                    msg.is_read
                      ? "border-slate-200/70 bg-white/55 dark:border-white/10 dark:bg-white/4"
                      : "border-[#0066CC]/35 bg-[#0066CC]/8 dark:bg-[#0066CC]/15"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-bold text-foreground">
                        {msg.sender_name}
                      </span>
                      <span className="text-muted-foreground">
                        {" "}
                        · {msg.sender_org} ({msg.sender_email})
                      </span>
                    </div>
                    {!msg.is_read && (
                      <form action={markMessageReadAction}>
                        <input type="hidden" name="messageId" value={msg.id} />
                        <Button type="submit" size="sm" variant="outline">
                          <Check className="mr-1 h-3.5 w-3.5" />
                          Marquer comme lu
                        </Button>
                      </form>
                    )}
                  </div>
                  <p className="leading-relaxed text-muted-foreground">
                    {msg.message}
                  </p>
                </div>
              ))
            )}
          </div>
        </section>

        <MyApplicationsSection />
        <CvBuilderForm initialCv={cv} />
        <CvDocumentsSection documents={documents} />

        <button
          type="submit"
          form="cv-builder-form"
          className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-[#0066CC] px-6 text-sm font-bold text-white shadow-lg shadow-[#0066CC]/30 transition-colors hover:bg-[#0052A3]"
        >
          Enregistrer mon CV
        </button>
      </div>
    </main>
  );
}
