"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export type DocFormState = {
  error?: string;
  success?: boolean;
};

export async function uploadDocumentAction(
  _prevState: DocFormState,
  formData: FormData
): Promise<DocFormState> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Session expirée, veuillez vous reconnecter." };
  }

  const docType = String(formData.get("doc_type") ?? "diploma");
  const label = String(formData.get("label") ?? "").trim();
  const file = formData.get("file") as File | null;

  if (!label || !file || file.size === 0) {
    return { error: "Veuillez indiquer un libellé et choisir un fichier PDF." };
  }

  if (file.type !== "application/pdf") {
    return { error: "Seuls les fichiers PDF sont acceptés." };
  }

  if (file.size > 1024 * 1024) {
    return { error: "Le fichier ne doit pas dépasser 1 Mo." };
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const storagePath = `${user.id}/${Date.now()}-${safeName}`;

  const { error: uploadError } = await supabase.storage
    .from("cv-documents")
    .upload(storagePath, file, { contentType: "application/pdf" });

  if (uploadError) {
    return { error: uploadError.message };
  }

  const { error: dbError } = await supabase.from("cv_documents").insert({
    user_id: user.id,
    doc_type: docType,
    label,
    storage_path: storagePath,
    status: "pending",
  });

  if (dbError) {
    return { error: dbError.message };
  }

  revalidatePath("/mon-cv");
  return { success: true };
}

export async function deleteDocumentAction(formData: FormData) {
  const docId = String(formData.get("docId") ?? "");
  const storagePath = String(formData.get("storagePath") ?? "");

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || !docId) return;

  await supabase.storage.from("cv-documents").remove([storagePath]);
  await supabase
    .from("cv_documents")
    .delete()
    .eq("id", docId)
    .eq("user_id", user.id);

  revalidatePath("/mon-cv");
}
