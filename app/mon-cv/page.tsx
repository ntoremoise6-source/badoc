import { redirect } from "next/navigation";
import { Check, Mail } from "lucide-react";
import { markMessageReadAction } from "@/app/mon-cv/actions";
import { CvBuilderForm, type TalentCv } from "@/components/cv-builder-form";
import {
  CvDocumentsSection,
  type CvDocumentItem,
} from "@/components/cv-documents-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import { MyApplicationsSection } from "@/components/my-applications-section";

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
    <main className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Mon CV — {user.user_metadata?.first_name ?? user.email}
          </h1>
          <p className="text-sm text-muted-foreground">
            Gérez votre parcours, vos justificatifs et vos messages recruteurs.
          </p>
        </div>
        {unreadCount > 0 && (
          <Badge className="bg-[#C8102E] text-white">
            {unreadCount} nouveau(x) message(s)
          </Badge>
        )}
      </div>

      {/* Boîte de réception des recruteurs */}
      <Card className="border-border/80">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Mail className="h-5 w-5 text-[#0066CC] dark:text-blue-400" />
            Messages des recruteurs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {!messages || messages.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Aucun message reçu pour le moment.
            </p>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`space-y-2 rounded-lg border p-4 text-sm ${
                  msg.is_read
                    ? "bg-background"
                    : "border-[#0066CC]/40 bg-[#0066CC]/5"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-semibold">{msg.sender_name}</span>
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
        </CardContent>
      </Card>
<MyApplicationsSection />
      <CvBuilderForm initialCv={cv} />
      <CvDocumentsSection documents={documents} />
            <Button
        type="submit"
        form="cv-builder-form"
        size="lg"
        className="w-full bg-[#0066CC] text-white hover:bg-[#0052A3]"
      >
        Enregistrer mon CV
      </Button>

    </main>
  );
}
