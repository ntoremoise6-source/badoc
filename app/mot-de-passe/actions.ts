"use server";

import { createServerSupabaseClient } from "@/lib/supabase-server";

export type PasswordActionState = {
  error?: string;
  success?: string;
};

export async function updatePasswordAction(
  _prevState: PasswordActionState,
  formData: FormData
): Promise<PasswordActionState> {
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");

  if (password.length < 6) {
    return {
      error: "Le mot de passe doit contenir au moins 6 caractères.",
    };
  }

  if (password !== confirmPassword) {
    return { error: "Les deux mots de passe ne correspondent pas." };
  }

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      error:
        "Votre lien a expiré ou vous n'êtes pas connecté. Veuillez demander un nouveau lien de réinitialisation.",
    };
  }

  const { error } = await supabase.auth.updateUser({ password });
  if (error) {
    return { error: error.message };
  }

  return {
    success: "Votre mot de passe a bien été mis à jour !",
  };
}
