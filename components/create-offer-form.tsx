"use client";

import * as React from "react";
import { useActionState } from "react";
import { Plus, PlusCircle, Trash2 } from "lucide-react";
import {
  createJobOfferAction,
  type OfferActionState,
} from "@/app/espace-recruteur/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CONTRACT_TYPES,
  COUNTRIES,
  LANGUAGE_LEVELS,
  LANGUAGES,
  SECTORS,
  WORK_MODES,
  formatLanguageEntry,
  getLanguageLevelMeta,
  type LanguageLevel,
} from "@/lib/cv-options";

const OTHER_OPTION = "__OTHER__";
const initialState: OfferActionState = {};

type LanguageRow = {
  selectedLanguage: string;
  customLanguage: string;
  level: LanguageLevel;
};

const GLASS_LIGHT =
  "border border-slate-200/80 bg-white/75 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_10px_30px_-15px_rgba(11,37,69,0.12)] dark:border-white/10 dark:bg-slate-900/55 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_14px_34px_-16px_rgba(0,0,0,0.5)]";

const SELECT_CLASS =
  "flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring";

function LanguageBars({ level }: { level: LanguageLevel }) {
  const meta = getLanguageLevelMeta(level);
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`Niveau ${meta.label} (${level}/5)`}
      title={`${meta.label} (${meta.cefr})`}
    >
      {[1, 2, 3, 4, 5].map((segment) => (
        <span
          key={segment}
          className={`h-2 w-4 rounded-full transition-colors ${
            segment <= level
              ? "bg-[#0066CC]"
              : "bg-slate-200 dark:bg-slate-700"
          }`}
        />
      ))}
    </div>
  );
}

export function CreateOfferForm({
  defaultCompanyName,
}: {
  defaultCompanyName: string;
}) {
  const [state, formAction, isPending] = useActionState(
    createJobOfferAction,
    initialState
  );

  const [selectedCountry, setSelectedCountry] = React.useState<string>("RD Congo");
  const [customCountry, setCustomCountry] = React.useState<string>("");
  const [city, setCity] = React.useState<string>("");

  const resolvedCountry =
    selectedCountry === OTHER_OPTION
      ? customCountry.trim()
      : selectedCountry.trim();
  const combinedLocation = [city.trim(), resolvedCountry]
    .filter(Boolean)
    .join(", ");

  const [languageRows, setLanguageRows] = React.useState<LanguageRow[]>([
    { selectedLanguage: "Français", customLanguage: "", level: 3 },
  ]);

  const serializedLanguages = languageRows
    .map((row) => {
      const name =
        row.selectedLanguage === OTHER_OPTION
          ? row.customLanguage.trim()
          : row.selectedLanguage.trim();
      if (!name) return "";
      return formatLanguageEntry(name, row.level);
    })
    .filter(Boolean)
    .join(", ");

  return (
    <section className={`rounded-2xl p-6 ${GLASS_LIGHT}`}>
      <div className="mb-5 flex items-center gap-2.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/25">
          <PlusCircle className="h-4 w-4" />
        </span>
        <h2 className="text-lg font-bold text-foreground">
          Publier une nouvelle offre d&apos;emploi
        </h2>
      </div>

      <form action={formAction} className="space-y-4">
        <input type="hidden" name="country" value={resolvedCountry} />
        <input type="hidden" name="city" value={city.trim()} />
        <input type="hidden" name="location" value={combinedLocation} />
        <input type="hidden" name="languages" value={serializedLanguages} />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="title">Intitulé du poste *</Label>
            <Input
              id="title"
              name="title"
              required
              placeholder="Ex: Data Analyst Junior"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="companyName">Entreprise / Organisation *</Label>
            <Input
              id="companyName"
              name="companyName"
              defaultValue={defaultCompanyName}
              required
              placeholder="Ex: Banque de l'Est"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="offer_country">Pays *</Label>
            <select
              id="offer_country"
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              required
              className={SELECT_CLASS}
            >
              <option value="">Sélectionner un pays</option>
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
              <option value={OTHER_OPTION}>Autre pays...</option>
            </select>
            {selectedCountry === OTHER_OPTION && (
              <Input
                value={customCountry}
                onChange={(e) => setCustomCountry(e.target.value)}
                placeholder="Précisez le pays"
                className="mt-2"
                required
              />
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="offer_city">Ville *</Label>
            <Input
              id="offer_city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
              placeholder="Ex: Kinshasa, Bukavu, Paris"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="sector">Secteur d&apos;activité *</Label>
            <select
              id="sector"
              name="sector"
              defaultValue="Ingénierie & BTP"
              required
              className={SELECT_CLASS}
            >
              {SECTORS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="contractType">Type de contrat</Label>
              <select
                id="contractType"
                name="contractType"
                defaultValue="CDI"
                className={SELECT_CLASS}
              >
                {CONTRACT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="workMode">Mode</Label>
              <select
                id="workMode"
                name="workMode"
                defaultValue="Sur site"
                className={SELECT_CLASS}
              >
                {WORK_MODES.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="requiredDegree">Diplôme requis</Label>
            <Input
              id="requiredDegree"
              name="requiredDegree"
              placeholder="Ex: Master / Bac+5 en Génie civil"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="experienceLevel">Expérience souhaitée</Label>
            <Input
              id="experienceLevel"
              name="experienceLevel"
              placeholder="Ex: Confirmé (4 à 6 ans)"
            />
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <Label>Langues requises</Label>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                setLanguageRows((prev) => [
                  ...prev,
                  { selectedLanguage: "Anglais", customLanguage: "", level: 3 },
                ])
              }
            >
              <Plus className="mr-1 h-4 w-4" /> Ajouter une langue
            </Button>
          </div>
          <div className="space-y-2">
            {languageRows.map((row, idx) => (
              <div
                key={idx}
                className="grid gap-2.5 rounded-lg border p-3 sm:grid-cols-[1fr_1fr_auto_auto] sm:items-center"
              >
                <div className="space-y-2">
                  <select
                    aria-label="Choisir une langue"
                    value={row.selectedLanguage}
                    onChange={(e) => {
                      const value = e.target.value;
                      setLanguageRows((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, selectedLanguage: value } : item
                        )
                      );
                    }}
                    className={SELECT_CLASS}
                  >
                    <option value="">Sélectionner une langue</option>
                    {LANGUAGES.map((lang) => (
                      <option key={lang} value={lang}>
                        {lang}
                      </option>
                    ))}
                    <option value={OTHER_OPTION}>Autre langue...</option>
                  </select>
                  {row.selectedLanguage === OTHER_OPTION && (
                    <Input
                      placeholder="Précisez la langue"
                      value={row.customLanguage}
                      onChange={(e) => {
                        const value = e.target.value;
                        setLanguageRows((prev) =>
                          prev.map((item, i) =>
                            i === idx
                              ? { ...item, customLanguage: value }
                              : item
                          )
                        );
                      }}
                    />
                  )}
                </div>

                <select
                  aria-label="Niveau requis"
                  value={row.level}
                  onChange={(e) => {
                    const nextLevel = Number(e.target.value) as LanguageLevel;
                    setLanguageRows((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, level: nextLevel } : item
                      )
                    );
                  }}
                  className={SELECT_CLASS}
                >
                  {LANGUAGE_LEVELS.map((lvl) => (
                    <option key={lvl.value} value={lvl.value}>
                      {lvl.display}
                    </option>
                  ))}
                </select>

                <LanguageBars level={row.level} />

                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  disabled={languageRows.length === 1}
                  onClick={() =>
                    setLanguageRows((prev) => prev.filter((_, i) => i !== idx))
                  }
                  aria-label="Supprimer cette langue"
                >
                  <Trash2 className="h-4 w-4 text-muted-foreground" />
                </Button>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="requiredSkills">
            Compétences clés (séparées par des virgules)
          </Label>
          <Input
            id="requiredSkills"
            name="requiredSkills"
            placeholder="Ex: Python, SQL, Power BI, Gestion de projet"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="description">Description du poste *</Label>
          <Textarea
            id="description"
            name="description"
            rows={4}
            required
            placeholder="Missions principales, profil recherché, avantages..."
          />
        </div>

        {state.error && (
          <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-2.5 text-xs font-medium text-red-700 dark:text-red-300">
            {state.error}
          </p>
        )}
        {state.success && (
          <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            {state.success}
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex h-10 items-center justify-center rounded-xl bg-[#0066CC] px-5 text-sm font-semibold text-white shadow-md shadow-[#0066CC]/25 transition-colors hover:bg-[#0052A3] disabled:opacity-60"
        >
          {isPending ? "Publication..." : "Publier l'annonce"}
        </button>
      </form>
    </section>
  );
}
