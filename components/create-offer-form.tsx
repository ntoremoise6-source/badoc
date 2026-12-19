"use client";

import { useActionState } from "react";
import { PlusCircle } from "lucide-react";
import {
  createJobOfferAction,
  type OfferActionState,
} from "@/app/espace-recruteur/actions";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const initialState: OfferActionState = {};

const GLASS_LIGHT =
  "border border-slate-200/80 bg-white/75 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_10px_30px_-15px_rgba(11,37,69,0.12)] dark:border-white/10 dark:bg-slate-900/55 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_14px_34px_-16px_rgba(0,0,0,0.5)]";

export function CreateOfferForm({
  defaultCompanyName,
}: {
  defaultCompanyName: string;
}) {
  const [state, formAction, isPending] = useActionState(
    createJobOfferAction,
    initialState
  );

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
            <Label htmlFor="location">Localisation *</Label>
            <Input
              id="location"
              name="location"
              required
              placeholder="Ex: Bukavu, Sud-Kivu"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="contractType">Contrat</Label>
              <Input
                id="contractType"
                name="contractType"
                defaultValue="CDI"
                placeholder="CDI, CDD, Mission..."
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="workMode">Mode</Label>
              <Input
                id="workMode"
                name="workMode"
                defaultValue="Sur site"
                placeholder="Sur site, Hybride..."
              />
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

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="languages">
              Langues requises (séparées par des virgules)
            </Label>
            <Input
              id="languages"
              name="languages"
              placeholder="Ex: Français C2, Anglais B2"
            />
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
