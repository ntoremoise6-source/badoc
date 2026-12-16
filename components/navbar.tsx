import { NavbarClient } from "@/components/navbar-client";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export async function Navbar() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const userName = user
    ? (user.user_metadata?.first_name as string | undefined) ??
      user.email?.split("@")[0] ??
      "Profil"
    : null;

  return <NavbarClient userName={userName} />;
}
