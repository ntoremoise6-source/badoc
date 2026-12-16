import { HomeContent } from "@/components/home-content";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export const instant = false;

export default async function HomePage() {
  const supabase = await createServerSupabaseClient();
  const { data: demoProfiles } = await supabase
    .from("demo_profiles")
    .select("*")
    .limit(1);

  const demoProfile = demoProfiles?.[0] ?? null;

  return <HomeContent demoProfile={demoProfile} />;
}
