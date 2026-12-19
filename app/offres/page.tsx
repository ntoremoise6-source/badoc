import {
  OffresContent,
  type OfferFilters,
  type PublicOffer,
} from "@/components/offres-content";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export const instant = false;

type SearchParams = Promise<{
  q?: string;
  country?: string;
  city?: string;
  contract?: string;
  sector?: string;
}>;

export default async function OffresPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const filters: OfferFilters = {
    q: (params.q ?? "").trim(),
    country: (params.country ?? "").trim(),
    city: (params.city ?? "").trim(),
    contract: (params.contract ?? "").trim(),
    sector: (params.sector ?? "").trim(),
  };

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let query = supabase
    .from("job_offers")
    .select("*")
    .eq("status", "open")
    .order("created_at", { ascending: false });

  if (filters.q) {
    query = query.or(
      `title.ilike.%${filters.q}%,company_name.ilike.%${filters.q}%,location.ilike.%${filters.q}%,description.ilike.%${filters.q}%`
    );
  }

  if (filters.country) {
    query = query.or(
      `country.ilike.%${filters.country}%,location.ilike.%${filters.country}%`
    );
  }

  if (filters.city) {
    query = query.or(
      `city.ilike.%${filters.city}%,location.ilike.%${filters.city}%`
    );
  }

  if (filters.contract) {
    query = query.ilike("contract_type", `%${filters.contract}%`);
  }

  if (filters.sector) {
    query = query.eq("sector", filters.sector);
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
      filters={filters}
      isLoggedIn={Boolean(user)}
      appliedOfferIds={appliedOfferIds}
    />
  );
}
