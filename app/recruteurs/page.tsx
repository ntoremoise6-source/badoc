import { RecruitersContent } from "@/components/recruiters-content";
import { type SearchableCv } from "@/components/recruiter-talent-card";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export const instant = false;

type SearchParams = Promise<{ q?: string }>;

export default async function RecruteursPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { q } = await searchParams;
  const keyword = (q ?? "").trim();

  const supabase = await createServerSupabaseClient();
  let query = supabase
    .from("talent_cvs")
    .select(
      "id, user_id, public_ref, visibility, title, location, availability, skills, languages, is_verified"
    )
    .in("visibility", ["public", "anonymized"])
    .order("updated_at", { ascending: false });

  if (keyword) {
    query = query.or(
      `title.ilike.%${keyword}%,location.ilike.%${keyword}%,public_ref.ilike.%${keyword}%`
    );
  }

  const { data: profiles } = await query;
  const talentList = (profiles ?? []) as SearchableCv[];

  return <RecruitersContent talentList={talentList} keyword={keyword} />;
}
