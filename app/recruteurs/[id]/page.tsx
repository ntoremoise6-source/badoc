import { notFound } from "next/navigation";
import { RecruiterCvDetail } from "@/components/recruiter-cv-detail";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export const instant = false;

export default async function RecruiterCvDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const supabase = await createServerSupabaseClient();
  const { data: cv } = await supabase
    .from("talent_cvs")
    .select("*")
    .eq("id", id)
    .in("visibility", ["public", "anonymized"])
    .single();

  if (!cv) {
    notFound();
  }

  return <RecruiterCvDetail cv={cv} />;
}
