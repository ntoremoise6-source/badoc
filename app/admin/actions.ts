"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import { createServerSupabaseClient } from "@/lib/supabase-server";

function getAdminSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

async function requireAdmin() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Non authentifié");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "admin") {
    throw new Error("Accès réservé aux administrateurs");
  }

  return user;
}

export async function updateRecruiterStatusAction(formData: FormData) {
  await requireAdmin();

  const profileId = String(formData.get("profileId") ?? "");
  const status = String(formData.get("status") ?? "");

  if (!profileId || (status !== "approved" && status !== "rejected")) {
    return;
  }

  const admin = getAdminSupabase();
  const { data: recruiter } = await admin
    .from("profiles")
    .update({
      recruiter_status: status,
      updated_at: new Date().toISOString(),
    })
    .eq("id", profileId)
    .select("email, full_name, company_name")
    .single();

  if (status === "approved" && recruiter?.email && process.env.RESEND_API_KEY) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const siteUrl =
        process.env.NEXT_PUBLIC_SITE_URL ?? "https://badoc-jehz.vercel.app";
      await resend.emails.send({
        from: "BADOC <onboarding@resend.dev>",
        to: recruiter.email,
        subject: "Votre compte recruteur BADOC est validé",
        html: `<p>Bonjour ${recruiter.full_name ?? ""},</p>
               <p>Votre compte recruteur pour <strong>${recruiter.company_name ?? "votre organisation"}</strong> a été validé par l'équipe BADOC.</p>
               <p>Vous pouvez dès maintenant publier vos offres d'emploi depuis votre espace : <a href="${siteUrl}/espace-recruteur">${siteUrl}/espace-recruteur</a></p>`,
      });
    } catch {
      // Ignore en mode test Resend si l'adresse n'est pas encore vérifiée
    }
  }

  revalidatePath("/admin");
}

export async function toggleCvVerifiedAction(formData: FormData) {
  await requireAdmin();

  const cvId = String(formData.get("cvId") ?? "");
  const nextVerified = String(formData.get("nextVerified") ?? "") === "true";

  if (!cvId) return;

  const admin = getAdminSupabase();
  await admin
    .from("talent_cvs")
    .update({ is_verified: nextVerified })
    .eq("id", cvId);

  revalidatePath("/admin");
  revalidatePath("/recruteurs");
}

export async function updateDocumentStatusAction(formData: FormData) {
  await requireAdmin();

  const documentId = String(formData.get("documentId") ?? "");
  const status = String(formData.get("status") ?? "");

  if (!documentId || (status !== "approved" && status !== "rejected")) {
    return;
  }

  const admin = getAdminSupabase();
  await admin
    .from("cv_documents")
    .update({ status })
    .eq("id", documentId);

  revalidatePath("/admin");
  revalidatePath("/mon-cv");
}
