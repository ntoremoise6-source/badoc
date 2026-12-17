import { HomeContent } from "@/components/home-content";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export const instant = false;

export default async function HomePage() {
  const supabase = await createServerSupabaseClient();

  const [{ data: demoProfiles }, { data: recentOffers }] = await Promise.all([
    supabase.from("demo_profiles").select("*").limit(1),
    supabase
      .from("job_offers")
      .select("id, title, company_name, location, contract_type")
      .eq("status", "open")
      .order("created_at", { ascending: false })
      .limit(3),
  ]);

  const demoProfile = demoProfiles?.[0] ?? null;

  return (
    <HomeContent
      demoProfile={demoProfile}
      recentOffers={recentOffers ?? []}
    />
  );
}
