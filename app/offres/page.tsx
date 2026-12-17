import {
  OffresContent,
  type PublicOffer,
} from "@/components/offres-content";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export const instant = false;

type SearchParams = Promise<{ q?: string }>;

export default async function OffresPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { q } = await searchParams;
  const keyword = (q ?? "").trim();

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let query = supabase
    .from("job_offers")
    .select(
      "id, title, company_name, location, contract_type, work_mode, description, required_skills"
    )
    .eq("status", "open")
    .order("created_at", { ascending: false });

  if (keyword) {
    query = query.or(
      `title.ilike.%${keyword}%,company_name.ilike.%${keyword}%,location.ilike.%${keyword}%`
    );
  }

  const { data: offers } = await query;

  let appliedOfferIds: string[] = [];
  if (user) {
    const { data: myApps } = await supabase
      .from("job_applications")
      .select("offer_id")
      .eq("talent_user_id", user.id);

    appliedOfferIds = (myApps ?? []).map((a) => a.offer_id);
  }

  return (
    <OffresContent
      offers={(offers ?? []) as PublicOffer[]}
      keyword={keyword}
      isLoggedIn={Boolean(user)}
      appliedOfferIds={appliedOfferIds}
    />
  );
}
