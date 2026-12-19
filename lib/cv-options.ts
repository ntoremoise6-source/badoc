export const COUNTRIES = [
  "RD Congo",
  "France",
  "Belgique",
  "Canada",
  "Suisse",
  "États-Unis",
  "Royaume-Uni",
  "Burundi",
  "Rwanda",
  "Allemagne",
  "Pays-Bas",
  "Luxembourg",
  "Espagne",
  "Italie",
  "Portugal",
  "Sénégal",
  "Côte d'Ivoire",
  "Cameroun",
  "Congo-Brazzaville",
  "Maroc",
  "Tunisie",
  "Afrique du Sud",
  "Kenya",
  "Tanzanie",
  "Ouganda",
  "Chine",
] as const;

export const LANGUAGES = [
  "Français",
  "Anglais",
  "Lingala",
  "Swahili",
  "Kikongo",
  "Tshiluba",
  "Espagnol",
  "Néerlandais",
  "Allemand",
  "Portugais",
  "Italien",
  "Arabe",
  "Chinois (Mandarin)",
  "Russe",
] as const;

export const AVAILABILITY_OPTIONS = [
  "Disponible immédiatement",
  "Sous 1 à 2 semaines",
  "Préavis d'1 mois",
  "Préavis de 2 mois",
  "Préavis de 3 mois",
  "Dans 3 à 6 mois",
  "À convenir / En veille",
] as const;

export const CONTRACT_TYPES = [
  "Stage",
  "Mission ponctuelle / Expertise",
  "Freelance / Consultant",
  "Intérim / Remplacement",
  "CDD",
  "Volontariat / Mission humanitaire",
  "CDI",
] as const;

export const WORK_MODES = ["Sur site", "Hybride", "Télétravail"] as const;

export const SECTORS = [
  "Ingénierie & BTP",
  "Santé & Médical",
  "Finance & Audit",
  "Tech & Digital",
  "Communication & Marketing",
  "Ressources humaines",
  "Éducation & Formation",
  "ONG & Développement",
  "Juridique & Gouvernance",
  "Logistique & Supply Chain",
  "Énergie & Mines",
  "Autre",
] as const;

export type LanguageLevel = 1 | 2 | 3 | 4 | 5;

export const LANGUAGE_LEVELS: {
  value: LanguageLevel;
  label: string;
  cefr: string;
  display: string;
}[] = [
  { value: 1, label: "Débutant", cefr: "A1–A2", display: "Débutant (A1-A2)" },
  {
    value: 2,
    label: "Intermédiaire",
    cefr: "B1",
    display: "Intermédiaire (B1)",
  },
  { value: 3, label: "Courant", cefr: "B2", display: "Courant (B2)" },
  { value: 4, label: "Avancé", cefr: "C1", display: "Avancé (C1)" },
  {
    value: 5,
    label: "Langue maternelle",
    cefr: "C2",
    display: "Langue maternelle (C2)",
  },
];

export function getLanguageLevelMeta(level: LanguageLevel) {
  return (
    LANGUAGE_LEVELS.find((l) => l.value === level) ?? LANGUAGE_LEVELS[2]
  );
}

export function formatLanguageEntry(
  language: string,
  level: LanguageLevel
): string {
  const cleanName = language.trim();
  const meta = getLanguageLevelMeta(level);
  return `${cleanName} — ${meta.display}`;
}

export function parseLanguageEntry(raw: string): {
  name: string;
  level: LanguageLevel;
} {
  const text = raw.trim();
  if (!text) return { name: "", level: 3 };

  let name = text;
  let levelText = "";

  if (text.includes("—")) {
    const parts = text.split("—");
    name = parts[0].trim();
    levelText = parts.slice(1).join("—").trim();
  } else if (text.includes(" - ")) {
    const parts = text.split(" - ");
    name = parts[0].trim();
    levelText = parts.slice(1).join(" - ").trim();
  } else {
    const match = text.match(/^(.+?)\s+(A1|A2|B1|B2|C1|C2)$/i);
    if (match) {
      name = match[1].trim();
      levelText = match[2].toUpperCase();
    }
  }

  const probe = `${levelText} ${text}`.toLowerCase();
  let level: LanguageLevel = 3;

  if (
    probe.includes("maternelle") ||
    probe.includes("natif") ||
    probe.includes("native") ||
    probe.includes("c2") ||
    probe.includes("5/5")
  ) {
    level = 5;
  } else if (
    probe.includes("avancé") ||
    probe.includes("avance") ||
    probe.includes("bilingue") ||
    probe.includes("c1") ||
    probe.includes("4/5")
  ) {
    level = 4;
  } else if (
    probe.includes("courant") ||
    probe.includes("b2") ||
    probe.includes("3/5")
  ) {
    level = 3;
  } else if (
    probe.includes("intermédiaire") ||
    probe.includes("intermediaire") ||
    probe.includes("b1") ||
    probe.includes("2/5")
  ) {
    level = 2;
  } else if (
    probe.includes("débutant") ||
    probe.includes("debutant") ||
    probe.includes("notions") ||
    probe.includes("a1") ||
    probe.includes("a2") ||
    probe.includes("1/5")
  ) {
    level = 1;
  }

  return { name, level };
}

export function splitLocation(
  location?: string | null,
  country?: string | null,
  city?: string | null
): { city: string; country: string } {
  const existingCity = city?.trim() ?? "";
  const existingCountry = country?.trim() ?? "";

  if (existingCity || existingCountry) {
    return { city: existingCity, country: existingCountry };
  }

  const loc = location?.trim() ?? "";
  if (!loc) return { city: "", country: "" };

  const commaIndex = loc.indexOf(",");
  if (commaIndex === -1) {
    return { city: loc, country: "" };
  }

  return {
    city: loc.slice(0, commaIndex).trim(),
    country: loc.slice(commaIndex + 1).trim(),
  };
}
