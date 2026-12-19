"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export type OfferActionState = {
  error?: string;
  success?: string;
};

export async function createJobOfferAction(
  _prevState: OfferActionState,
  formData: FormData
): Promise<OfferActionState> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Vous devez être connecté." };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, recruiter_status, company_name")
    .eq("id", user.id)
    .single();

  if (
    !profile ||
    (profile.role !== "recruiter" && profile.role !== "admin") ||
    profile.recruiter_status !== "approved"
  ) {
    return {
      error:
        "Votre compte recruteur doit être validé avant de publier une offre.",
    };
  }

  const title = String(formData.get("title") ?? "").trim();
  const companyName =
    String(formData.get("companyName") ?? "").trim() ||
    profile.company_name ||
    "Organisation";
  const country = String(formData.get("country") ?? "").trim();
  const city = String(formData.get("city") ?? "").trim();
  const rawLocation = String(formData.get("location") ?? "").trim();
  const location = [city, country].filter(Boolean).join(", ") || rawLocation;
  const sector = String(formData.get("sector") ?? "").trim();
  const contractType = String(formData.get("contractType") ?? "CDI").trim();
  const workMode = String(formData.get("workMode") ?? "Sur site").trim();
  const requiredDegree = String(formData.get("requiredDegree") ?? "").trim();
  const experienceLevel = String(formData.get("experienceLevel") ?? "").trim();
  const languagesRaw = String(formData.get("languages") ?? "");
  const description = String(formData.get("description") ?? "").trim();
  const skillsRaw = String(formData.get("requiredSkills") ?? "");

  if (!title || !location || !description) {
    return {
      error: "Veuillez remplir le titre, le pays, la ville et la description.",
    };
  }

  const requiredSkills = skillsRaw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const languages = languagesRaw
    .split(",")
    .map((l) => l.trim())
    .filter(Boolean);

  const { error } = await supabase.from("job_offers").insert({
    recruiter_id: user.id,
    title,
    company_name: companyName,
    location,
    country: country || null,
    city: city || null,
    sector: sector || null,
    contract_type: contractType,
    work_mode: workMode,
    required_degree: requiredDegree || null,
    experience_level: experienceLevel || null,
    languages,
    description,
    required_skills: requiredSkills,
    status: "open",
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/espace-recruteur");
  revalidatePath("/offres");
  revalidatePath("/");

  return { success: "Votre offre d'emploi a été publiée !" };
}

export async function toggleOfferStatusAction(formData: FormData) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return;

  const offerId = String(formData.get("offerId") ?? "");
  const nextStatus =
    String(formData.get("nextStatus") ?? "") === "closed" ? "closed" : "open";

  if (!offerId) return;

  await supabase
    .from("job_offers")
    .update({ status: nextStatus, updated_at: new Date().toISOString() })
    .eq("id", offerId)
    .eq("recruiter_id", user.id);

  revalidatePath("/espace-recruteur");
  revalidatePath("/offres");
  revalidatePath("/");
}

export async function updateApplicationStatusAction(formData: FormData) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return;

  const applicationId = String(formData.get("applicationId") ?? "");
  const status = String(formData.get("status") ?? "");
  const allowed = ["pending", "reviewed", "shortlisted", "rejected"];

  if (!applicationId || !allowed.includes(status)) return;

  await supabase
    .from("job_applications")
    .update({ status })
    .eq("id", applicationId);

  revalidatePath("/espace-recruteur");
  revalidatePath("/mon-cv");
}
