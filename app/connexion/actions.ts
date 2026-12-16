"use server";

import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export type AuthState = {
  error?: string;
  message?: string;
};

export async function signInAction(
  _prevState: AuthState,
  formData: FormData
): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Veuillez saisir votre e-mail et votre mot de passe." };
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    if (error.message.toLowerCase().includes("email not confirmed")) {
      return { error: "Veuillez d'abord confirmer votre adresse e-mail." };
    }
    return { error: "E-mail ou mot de passe incorrect." };
  }

  const userId = data.user?.id;
  if (userId) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .single();

    if (profile?.role === "admin") {
      redirect("/admin");
    }
    if (profile?.role === "recruiter") {
      redirect("/espace-recruteur");
    }
  }

  redirect("/mon-cv");
}

export async function signUpAction(
  _prevState: AuthState,
  formData: FormData
): Promise<AuthState> {
  const firstName = String(formData.get("firstName") ?? "").trim();
  const lastName = String(formData.get("lastName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const rawRole = String(formData.get("role") ?? "talent");
  const role = rawRole === "recruiter" ? "recruiter" : "talent";
  const companyName = String(formData.get("companyName") ?? "").trim();
  const companyWebsite = String(formData.get("companyWebsite") ?? "").trim();

  if (!firstName || !lastName || !email || password.length < 6) {
    return {
      error:
        "Veuillez remplir tous les champs (mot de passe de 6 caractères minimum).",
    };
  }

  if (role === "recruiter" && !companyName) {
    return {
      error:
        "Veuillez indiquer le nom de votre entreprise ou organisation.",
    };
  }

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        first_name: firstName,
        last_name: lastName,
        role,
        company_name: companyName || null,
        company_website: companyWebsite || null,
      },
      emailRedirectTo: `${siteUrl}/auth/callback`,
    },
  });

  if (error) {
    return { error: error.message };
  }

  return {
    message:
      role === "recruiter"
        ? "Compte créé ! Confirmez votre e-mail. Votre compte recruteur sera ensuite validé par l'équipe BADOC."
        : "Compte créé ! Vérifiez votre boîte e-mail pour confirmer votre inscription.",
  };
}

export async function signOutAction() {
  const supabase = await createServerSupabaseClient();
  await supabase.auth.signOut();
  redirect("/");
}
