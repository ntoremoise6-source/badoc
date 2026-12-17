import { NavbarClient } from "@/components/navbar-client";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export async function Navbar() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let userName: string | null = null;
  let userRole: "talent" | "recruiter" | "admin" | null = null;

  if (user) {
    const firstName = user.user_metadata?.first_name;
    userName =
      typeof firstName === "string" && firstName.trim()
        ? firstName.trim()
        : (user.email?.split("@")[0] ?? "Membre");

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (
      profile?.role === "admin" ||
      profile?.role === "recruiter" ||
      profile?.role === "talent"
    ) {
      userRole = profile.role;
    } else {
      userRole = "talent";
    }
  }

  return <NavbarClient userName={userName} userRole={userRole} />;
}
