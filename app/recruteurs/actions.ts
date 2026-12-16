"use server";

import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import { supabase } from "@/lib/supabase";

export type ContactState = {
  error?: string;
  success?: boolean;
};

export async function sendTalentMessageAction(
  _prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  const talentUserId = String(formData.get("talent_user_id") ?? "");
  const cvRef = String(formData.get("cv_ref") ?? "");
  const senderName = String(formData.get("sender_name") ?? "").trim();
  const senderOrg = String(formData.get("sender_org") ?? "").trim();
  const senderEmail = String(formData.get("sender_email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!talentUserId || !senderName || !senderEmail || !message) {
    return { error: "Veuillez remplir tous les champs obligatoires." };
  }

  // 1. Enregistrer le message (notification immédiate dans /mon-cv)
  const { error } = await supabase.from("contact_messages").insert({
    talent_user_id: talentUserId,
    cv_ref: cvRef,
    sender_name: senderName,
    sender_org: senderOrg || "Non précisée",
    sender_email: senderEmail,
    message,
  });

  if (error) {
    return { error: error.message };
  }

  // 2. Envoyer aussi l'alerte par email si Resend et service_role sont configurés
  const resendKey = process.env.RESEND_API_KEY;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

  if (resendKey && serviceRoleKey && supabaseUrl) {
    const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey);
    const { data: userData } =
      await supabaseAdmin.auth.admin.getUserById(talentUserId);

    const talentEmail = userData?.user?.email;

    if (talentEmail) {
      const resend = new Resend(resendKey);
      await resend.emails.send({
        from: "BADOC <onboarding@resend.dev>",
        to: talentEmail,
        replyTo: senderEmail,
        subject: `Nouveau message recruteur (${cvRef}) — BADOC`,
        text: [
          `Bonjour,`,
          ``,
          `Vous avez reçu un nouveau message concernant votre profil ${cvRef} sur BADOC :`,
          ``,
          `Expéditeur : ${senderName} (${senderOrg || "Non précisée"})`,
          `Email de réponse : ${senderEmail}`,
          ``,
          `Message :`,
          message,
          ``,
          `Consultez aussi vos messages dans votre espace : /mon-cv`,
        ].join("\n"),
      });
    }
  }

  return { success: true };
}
