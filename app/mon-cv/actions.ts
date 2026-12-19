"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabaseClient } from "@/lib/supabase-server";

const MAX_BIO_LENGTH = 600;

export type CvFormState = {
  error?: string;
  success?: boolean;
};

export async function saveCvAction(
  _prevState: CvFormState,
  formData: FormData
): Promise<CvFormState> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Vous devez être connecté pour enregistrer votre CV." };
  }

  const firstName = String(formData.get("first_name") ?? "").trim();
  const lastName = String(formData.get("last_name") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const sector = String(formData.get("sector") ?? "").trim();
  const country = String(formData.get("country") ?? "").trim();
  const city = String(formData.get("city") ?? "").trim();
  const rawLocation = String(formData.get("location") ?? "").trim();
  const location = [city, country].filter(Boolean).join(", ") || rawLocation;
  const availability = String(formData.get("availability") ?? "").trim();
  const visibility = String(formData.get("visibility") ?? "private");
  const relocationReady = formData.get("relocation_ready") === "on";
  const bio = String(formData.get("bio") ?? "").trim();

  if (!firstName || !lastName || !title || !location) {
    return {
      error:
        "Le prénom, le nom, le métier visé, le pays et la ville sont obligatoires.",
    };
  }

  if (bio.length > MAX_BIO_LENGTH) {
    return {
      error: `La présentation ne doit pas dépasser ${MAX_BIO_LENGTH} caractères (actuellement ${bio.length}).`,
    };
  }

  const skills = String(formData.get("skills") ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const languages = String(formData.get("languages") ?? "")
    .split(",")
    .map((l) => l.trim())
    .filter(Boolean);

  const experiences = JSON.parse(String(formData.get("experiences") ?? "[]"));
  const educations = JSON.parse(String(formData.get("educations") ?? "[]"));

  const existingRef = String(formData.get("public_ref") ?? "").trim();
  const publicRef =
    existingRef ||
    `BTD-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

  const { error } = await supabase.from("talent_cvs").upsert(
    {
      user_id: user.id,
      public_ref: publicRef,
      visibility,
      first_name: firstName,
      last_name: lastName,
      title,
      sector: sector || null,
      location,
      country: country || null,
      city: city || null,
      availability: availability || "Disponible immédiatement",
      relocation_ready: relocationReady,
      bio,
      skills,
      languages,
      experiences,
      educations,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id" }
  );

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/mon-cv");
  revalidatePath("/recruteurs");
  revalidatePath("/admin");
  return { success: true };
}

export async function markMessageReadAction(formData: FormData) {
  const messageId = String(formData.get("messageId") ?? "");
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || !messageId) return;

  await supabase
    .from("contact_messages")
    .update({ is_read: true })
    .eq("id", messageId)
    .eq("talent_user_id", user.id);

  revalidatePath("/mon-cv");
}
