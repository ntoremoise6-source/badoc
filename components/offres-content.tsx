"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  GraduationCap,
  Languages,
  MapPin,
  RotateCcw,
  Search,
  Tag,
} from "lucide-react";
import { ApplyOfferButton } from "@/components/apply-offer-button";
import { useLanguage } from "@/components/language-provider";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { CONTRACT_TYPES, COUNTRIES, SECTORS } from "@/lib/cv-options";

export type OfferFilters = {
  q: string;
  country: string;
  city: string;
  contract: string;
  sector: string;
};

export type PublicOffer = {
  id: string;
  title: string;
  company_name: string;
  location: string;
  country?: string | null;
  city?: string | null;
  sector?: string | null;
  contract_type: string;
  work_mode: string;
  required_degree?: string | null;
  experience_level?: string | null;
  languages?: string[] | null;
  description: string;
  required_skills: string[] | null;
};

const GLASS_LIGHT =
  "border border-slate-200/80 bg-white/75 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_10px_30px_-15px_rgba(11,37,69,0.12)] dark:border-white/10 dark:bg-slate-900/55 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_14px_34px_-16px_rgba(0,0,0,0.5)]";

const FILTER_SELECT_CLASS =
  "flex h-10 w-full rounded-xl border border-white/20 bg-white/10 px-3 text-sm text-white backdrop-blur-md focus-visible:border-white/40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/25 [&>option]:bg-[#0B2545] [&>option]:text-white";

function HeroFlowLines() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1440 400"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M-60 290 C 280 90, 680 390, 1060 165 C 1250 65, 1380 120, 1500 60"
        stroke="url(#offresHeroLine)"
        strokeWidth="1.25"
        strokeOpacity="0.4"
      />
      <path
        d="M-40 120 C 340 330, 760 40, 1180 250 C 1320 320, 1410 270, 1500 210"
        stroke="#EAB308"
        strokeWidth="1"
        strokeOpacity="0.3"
      />
      <circle cx="1060" cy="165" r="3.5" fill="#EAB308" fillOpacity="0.72" />
      <circle cx="1180" cy="250" r="3" fill="#38BDF8" fillOpacity="0.7" />
      <defs>
        <linearGradient
          id="offresHeroLine"
          x1="0"
          y1="0"
          x2="1440"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#0066CC" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#EAB308" stopOpacity="0.55" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function LightFlowLines() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1440 700"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M-80 180 C 280 50, 620 330, 980 150 C 1220 30, 1360 150, 1520 90"
        stroke="#0066CC"
        strokeWidth="1.25"
        strokeOpacity="0.15"
      />
      <path
        d="M-60 520 C 320 340, 720 600, 1120 420 C 1300 340, 1410 410, 1520 360"
        stroke="#EAB308"
        strokeWidth="1.1"
        strokeOpacity="0.2"
      />
      <circle cx="980" cy="150" r="3" fill="#0066CC" fillOpacity="0.35" />
      <circle cx="1120" cy="420" r="3" fill="#EAB308" fillOpacity="0.45" />
    </svg>
  );
}

export function OffresContent({
  offers,
  filters,
  isLoggedIn,
  appliedOfferIds,
}: {
  offers: PublicOffer[];
  filters: OfferFilters;
  isLoggedIn: boolean;
  appliedOfferIds: string[];
}) {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const appliedSet = new Set(appliedOfferIds);

  const hasActiveFilters = Boolean(
    filters.q ||
      filters.country ||
      filters.city ||
      filters.contract ||
      filters.sector
  );

  return (
    <main className="overflow-x-clip bg-background">
      {/* En-tête atmosphérique #0B2545 & recherche multi-critères */}
      <section className="relative overflow-hidden bg-[#0B2545] text-white">
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#0066CC]/32 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#EAB308]/16 blur-3xl" />
        <HeroFlowLines />

        <div className="relative mx-auto max-w-5xl space-y-5 px-4 py-16 sm:px-6 sm:py-20">
          <Badge className="rounded-full bg-[#EAB308] px-3.5 py-1 text-xs font-bold tracking-wide text-slate-950 uppercase shadow-md shadow-[#EAB308]/25">
            {isEn ? "BADOC Opportunities" : "Opportunités BADOC"}
          </Badge>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {isEn ? "Jobs & missions" : "Offres d'emploi & missions"}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-blue-100/85">
            {isEn
              ? "Apply in one click with your BADOC CV to verified companies, NGOs, and institutions."
              : "Postulez en un clic avec votre CV BADOC auprès d'entreprises, ONG et institutions vérifiées."}
          </p>

          <form
            method="GET"
            className="space-y-3 rounded-2xl border border-white/15 bg-white/8 p-4 backdrop-blur-md"
          >
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="sm:col-span-2">
                <Input
                  name="q"
                  defaultValue={filters.q}
                  placeholder={
                    isEn
                      ? "Role, company or keyword (e.g. Engineer, HR...)"
                      : "Poste, entreprise ou mot-clé (ex: Ingénieur, RH...)"
                  }
                  className="h-10 rounded-xl border-white/20 bg-white/10 text-white placeholder:text-blue-100/65 backdrop-blur-md focus-visible:border-white/40 focus-visible:ring-white/20"
                />
              </div>

              <select
                name="country"
                defaultValue={filters.country}
                aria-label={isEn ? "Country" : "Pays"}
                className={FILTER_SELECT_CLASS}
              >
                <option value="">
                  {isEn ? "All countries" : "Tous les pays"}
                </option>
                {COUNTRIES.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>

              <Input
                name="city"
                defaultValue={filters.city}
                placeholder={isEn ? "City (e.g. Kinshasa)" : "Ville (ex: Kinshasa)"}
                className="h-10 rounded-xl border-white/20 bg-white/10 text-white placeholder:text-blue-100/65 backdrop-blur-md focus-visible:border-white/40 focus-visible:ring-white/20"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto_auto]">
              <select
                name="contract"
                defaultValue={filters.contract}
                aria-label={isEn ? "Contract type" : "Type de contrat"}
                className={FILTER_SELECT_CLASS}
              >
                <option value="">
                  {isEn ? "All contract types" : "Tous les contrats"}
                </option>
                {CONTRACT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>

              <select
                name="sector"
                defaultValue={filters.sector}
                aria-label={isEn ? "Sector" : "Secteur"}
                className={FILTER_SELECT_CLASS}
              >
                <option value="">
                  {isEn ? "All sectors" : "Tous les secteurs"}
                </option>
                {SECTORS.map((sector) => (
                  <option key={sector} value={sector}>
                    {sector}
                  </option>
                ))}
              </select>

              <button
                type="submit"
                className="inline-flex h-10 shrink-0 items-center justify-center rounded-xl bg-[#0066CC] px-5 text-sm font-semibold text-white shadow-lg shadow-[#0066CC]/35 transition-colors hover:bg-[#0052A3]"
              >
                <Search className="mr-2 h-4 w-4" />
                {isEn ? "Search" : "Rechercher"}
              </button>

              {hasActiveFilters && (
                <Link
                  href="/offres"
                  className="inline-flex h-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 px-4 text-sm font-medium text-blue-50 transition-colors hover:bg-white/20"
                >
                  <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
                  {isEn ? "Reset" : "Réinitialiser"}
                </Link>
              )}
            </div>
          </form>
        </div>
      </section>

      {/* Ligne tricolore BADOC */}
      <div className="grid h-1 w-full grid-cols-3">
        <div className="bg-[#0066CC]" />
        <div className="bg-[#EAB308]" />
        <div className="bg-[#C8102E]" />
      </div>

      {/* Liste des offres liquid mirror + lignes fluides */}
      <section className="relative overflow-hidden bg-slate-50 py-14 dark:bg-slate-950/90 sm:py-16">
        <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#0066CC]/8 blur-3xl dark:bg-[#0066CC]/14" />
        <LightFlowLines />

        <div className="relative mx-auto max-w-5xl space-y-6 px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-muted-foreground">
              <span className="font-bold text-foreground">{offers.length}</span>{" "}
              {isEn ? "open position(s)" : "offre(s) ouverte(s)"}
              {filters.q
                ? isEn
                  ? ` for “${filters.q}”`
                  : ` pour « ${filters.q} »`
                : ""}
            </p>
            {hasActiveFilters && (
              <Link
                href="/offres"
                className="inline-flex h-8 items-center rounded-lg px-3 text-xs font-semibold text-[#0066CC] transition-colors hover:bg-[#0066CC]/10 dark:text-sky-400"
              >
                {isEn ? "Clear all filters" : "Effacer tous les filtres"}
              </Link>
            )}
          </div>

          {offers.length === 0 ? (
            <div
              className={`rounded-2xl p-12 text-center text-sm text-muted-foreground ${GLASS_LIGHT}`}
            >
              {isEn
                ? "No published job offer matches your search yet."
                : "Aucune offre publiée ne correspond à votre recherche pour le moment."}
            </div>
          ) : (
            <div className="grid gap-5">
              {offers.map((offer, index) => {
                const skills = offer.required_skills ?? [];
                const languages = offer.languages ?? [];
                const hasMeta =
                  Boolean(offer.sector) ||
                  Boolean(offer.required_degree) ||
                  Boolean(offer.experience_level) ||
                  languages.length > 0;
                const isBlue = index % 2 === 0;

                return (
                  <article
                    key={offer.id}
                    className={`group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl ${GLASS_LIGHT}`}
                  >
                    <div
                      className={`pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full blur-2xl ${
                        isBlue ? "bg-[#0066CC]/12" : "bg-[#C8102E]/12"
                      }`}
                    />
                    <div className="relative space-y-4">
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Badge
                            className={`rounded-full px-3 py-0.5 text-xs font-semibold text-white shadow-sm ${
                              isBlue ? "bg-[#0066CC]" : "bg-[#C8102E]"
                            }`}
                          >
                            <Briefcase className="mr-1.5 h-3.5 w-3.5" />
                            {offer.contract_type} · {offer.work_mode}
                          </Badge>
                          <span className="flex items-center gap-1.5 text-xs font-semibold text-foreground/80">
                            <MapPin className="h-3.5 w-3.5 text-[#C8102E]" />
                            {offer.location}
                          </span>
                        </div>

                        <h2 className="text-xl font-bold text-foreground">
                          {offer.title}
                        </h2>

                        <p className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                          <Building2 className="h-4 w-4 text-[#0066CC] dark:text-sky-400" />
                          {offer.company_name}
                        </p>
                      </div>

                      {hasMeta && (
                        <div className="flex flex-wrap gap-2">
                          {offer.sector && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/65 px-3 py-1 text-xs font-medium text-foreground dark:border-white/10 dark:bg-white/5">
                              <Tag className="h-3.5 w-3.5 text-[#0066CC] dark:text-sky-400" />
                              {offer.sector}
                            </span>
                          )}
                          {offer.required_degree && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/65 px-3 py-1 text-xs font-medium text-foreground dark:border-white/10 dark:bg-white/5">
                              <GraduationCap className="h-3.5 w-3.5 text-[#C8102E]" />
                              {offer.required_degree}
                            </span>
                          )}
                          {offer.experience_level && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/65 px-3 py-1 text-xs font-medium text-foreground dark:border-white/10 dark:bg-white/5">
                              <Award className="h-3.5 w-3.5 text-[#EAB308]" />
                              {offer.experience_level}
                            </span>
                          )}
                          {languages.length > 0 && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0066CC]/30 bg-[#0066CC]/8 px-3 py-1 text-xs font-medium text-[#0066CC] dark:text-sky-300">
                              <Languages className="h-3.5 w-3.5" />
                              {languages.join(" · ")}
                            </span>
                          )}
                        </div>
                      )}

                      <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                        {offer.description}
                      </p>

                      {skills.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {skills.map((skill) => (
                            <Badge
                              key={skill}
                              variant="secondary"
                              className="rounded-full font-medium"
                            >
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      )}

                      <div className="pt-1">
                        <ApplyOfferButton
                          offerId={offer.id}
                          isLoggedIn={isLoggedIn}
                          alreadyApplied={appliedSet.has(offer.id)}
                        />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Bandeau recruteur bleu profond + courbe lumineuse */}
      <section className="relative overflow-hidden bg-[#0B2545] py-14 text-white">
        <div className="pointer-events-none absolute -top-16 -left-16 h-60 w-60 rounded-full bg-[#0066CC]/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 -bottom-16 h-60 w-60 rounded-full bg-[#EAB308]/18 blur-3xl" />
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1440 180"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M-60 150 C 360 20, 920 190, 1500 40"
            stroke="#EAB308"
            strokeWidth="1.2"
            strokeOpacity="0.25"
          />
        </svg>

        <div className="relative mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-6 px-4 sm:px-6">
          <div className="space-y-1.5">
            <p className="text-lg font-bold text-white sm:text-xl">
              {isEn
                ? "Are you hiring for your organization?"
                : "Vous recrutez pour votre organisation ?"}
            </p>
            <p className="text-sm text-blue-100/85">
              {isEn
                ? "Publish your open roles and receive structured applications directly."
                : "Publiez vos offres et recevez directement les candidatures structurées de la diaspora."}
            </p>
          </div>
          <Link
            href="/espace-recruteur"
            className="group inline-flex h-11 items-center justify-center rounded-xl bg-[#EAB308] px-6 text-sm font-bold text-slate-950 shadow-lg shadow-[#EAB308]/25 transition-colors hover:bg-amber-400"
          >
            {isEn ? "Post a job offer" : "Publier une offre"}
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </main>
  );
}
