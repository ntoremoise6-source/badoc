import {
  RecruitersContent,
  type RecruiterFilters,
} from "@/components/recruiters-content";
import { type SearchableCv } from "@/components/recruiter-talent-card";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export const instant = false;

type SearchParams = Promise<{
  q?: string;
  location?: string;
  availability?: string;
  language?: string;
  visibility?: string;
  verified?: string;
  relocation?: string;
}>;

type RawCv = SearchableCv & {
  first_name?: string | null;
  last_name?: string | null;
  relocation_ready?: boolean;
};

function matchesText(value: string | null | undefined, needle: string): boolean {
  if (!needle) return true;
  return (value ?? "").toLowerCase().includes(needle);
}

export default async function RecruteursPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const filters: RecruiterFilters = {
    q: (params.q ?? "").trim(),
    location: (params.location ?? "").trim(),
    availability: (params.availability ?? "").trim(),
    language: (params.language ?? "").trim(),
    visibility:
      params.visibility === "public" || params.visibility === "anonymized"
        ? params.visibility
        : "all",
    verified: params.verified === "1",
    relocation: params.relocation === "1",
  };

  const supabase = await createServerSupabaseClient();
  const { data: profiles } = await supabase
    .from("talent_cvs")
    .select(
      "id, user_id, public_ref, visibility, first_name, last_name, title, location, availability, relocation_ready, skills, languages, is_verified"
    )
    .in("visibility", ["public", "anonymized"])
    .order("updated_at", { ascending: false });

  // Masque systématiquement le nom des profils anonymisés avant tout filtrage/envoi client
  const sanitizedList: RawCv[] = ((profiles ?? []) as RawCv[]).map((cv) =>
    cv.visibility === "public"
      ? cv
      : { ...cv, first_name: null, last_name: null }
  );

  const qLower = filters.q.toLowerCase();
  const locationLower = filters.location.toLowerCase();
  const availabilityLower = filters.availability.toLowerCase();
  const languageLower = filters.language.toLowerCase();

  const talentList = sanitizedList.filter((cv) => {
    if (filters.visibility !== "all" && cv.visibility !== filters.visibility) {
      return false;
    }
    if (filters.verified && !cv.is_verified) {
      return false;
    }
    if (filters.relocation && !cv.relocation_ready) {
      return false;
    }
    if (locationLower && !matchesText(cv.location, locationLower)) {
      return false;
    }
    if (
      availabilityLower &&
      !matchesText(cv.availability, availabilityLower)
    ) {
      return false;
    }
    if (
      languageLower &&
      !(cv.languages ?? []).some((l) => matchesText(l, languageLower))
    ) {
      return false;
    }
    if (qLower) {
      const fullName =
        cv.visibility === "public"
          ? `${cv.first_name ?? ""} ${cv.last_name ?? ""}`.trim()
          : "";
      const inFields =
        matchesText(cv.title, qLower) ||
        matchesText(cv.public_ref, qLower) ||
        matchesText(cv.location, qLower) ||
        matchesText(fullName, qLower) ||
        (cv.skills ?? []).some((s) => matchesText(s, qLower)) ||
        (cv.languages ?? []).some((l) => matchesText(l, qLower));
      if (!inFields) return false;
    }
    return true;
  });

  return <RecruitersContent talentList={talentList} filters={filters} />;
}
