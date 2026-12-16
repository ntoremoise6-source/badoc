"use server";

import { revalidatePath } from "next/cache";
import { supabase } from "@/lib/supabase";

export type FormState = {
  error?: string;
  success?: boolean;
};

export async function createProfileAction(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const title = String(formData.get("title") ?? "").trim();
  const location = String(formData.get("location") ?? "").trim();
  const availability = String(formData.get("availability") ?? "").trim();
  const bio = String(formData.get("bio") ?? "").trim();
  const skillsRaw = String(formData.get("skills") ?? "");
  const languagesRaw = String(formData.get("languages") ?? "");

  if (!title || !location || !bio) {
    return { error: "Veuillez remplir le métier, la ville et la présentation." };
  }

  const skills = skillsRaw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const languages = languagesRaw
    .split(",")
    .map((l) => l.trim())
    .filter(Boolean);

  const publicRef = `REF-${Math.random()
    .toString(36)
    .substring(2, 7)
    .toUpperCase()}`;

  const { error } = await supabase.from("demo_profiles").insert({
    public_ref: publicRef,
    title,
    location,
    availability: availability || "Disponible immédiatement",
    bio,
    skills,
    languages,
    is_verified: true,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/");
  return { success: true };
}
