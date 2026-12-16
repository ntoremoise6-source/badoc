"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export type ApplyState = {
  error?: string;
  success?: string;
};

export async function applyToOfferAction(
  _prevState: ApplyState,
  formData: FormData
): Promise<ApplyState> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Veuillez vous connecter pour postuler." };
  }

  const offerId = String(formData.get("offerId") ?? "");
  const coverNote = String(formData.get("coverNote") ?? "").trim();

  if (!offerId) {
    return { error: "Offre introuvable." };
  }

  const { data: cv } = await supabase
    .from("talent_cvs")
    .select("id, public_ref, title")
    .eq("user_id", user.id)
    .single();

  if (!cv) {
    return {
      error:
        "Créez d'abord votre CV dans « Mon CV » avant de postuler à une offre.",
    };
  }

  const { error } = await supabase.from("job_applications").insert({
    offer_id: offerId,
    talent_user_id: user.id,
    cv_id: cv.id,
    cover_note: coverNote || null,
    status: "pending",
  });

  if (error) {
    if (error.code === "23505") {
      return { error: "Vous avez déjà postulé à cette offre." };
    }
    return { error: error.message };
  }

  // Notification e-mail au recruteur via Resend
  if (process.env.RESEND_API_KEY && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    try {
      const admin = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
      );

      const { data: offer } = await admin
        .from("job_offers")
        .select("title, recruiter_id")
        .eq("id", offerId)
        .single();

      if (offer?.recruiter_id) {
        const { data: recruiter } = await admin
          .from("profiles")
          .select("email, full_name")
          .eq("id", offer.recruiter_id)
          .single();

        if (recruiter?.email) {
          const resend = new Resend(process.env.RESEND_API_KEY);
          const siteUrl =
            process.env.NEXT_PUBLIC_SITE_URL ?? "https://badoc-jehz.vercel.app";
          await resend.emails.send({
            from: "BADOC <onboarding@resend.dev>",
            to: recruiter.email,
            subject: `Nouvelle candidature pour : ${offer.title}`,
            html: `<p>Bonjour ${recruiter.full_name ?? ""},</p>
                   <p>Un talent BADOC (<strong>${cv.title}</strong> · ${cv.public_ref}) vient de postuler à votre offre <strong>${offer.title}</strong>.</p>
                   ${coverNote ? `<p><em>Message du candidat :</em><br/>${coverNote}</p>` : ""}
                   <p>Consultez sa candidature dans votre espace recruteur : <a href="${siteUrl}/espace-recruteur">${siteUrl}/espace-recruteur</a></p>`,
          });
        }
      }
    } catch {
      // Ignore en mode test Resend
    }
  }

  revalidatePath("/offres");
  revalidatePath("/mon-cv");
  revalidatePath("/espace-recruteur");

  return { success: "Candidature envoyée avec succès !" };
}
