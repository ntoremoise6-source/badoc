"use client";

import { useActionState } from "react";
import { PlusCircle } from "lucide-react";
import {
  createJobOfferAction,
  type OfferActionState,
} from "@/app/espace-recruteur/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const initialState: OfferActionState = {};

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
    <Card className="border-t-4 border-t-[#0066CC]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <PlusCircle className="h-5 w-5 text-[#0066CC]" />
          Publier une nouvelle offre d&apos;emploi
        </CardTitle>
      </CardHeader>
      <CardContent>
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
            <p className="rounded-md bg-destructive/10 p-2.5 text-xs text-destructive">
              {state.error}
            </p>
          )}
          {state.success && (
            <p className="rounded-md bg-emerald-600/10 p-2.5 text-xs text-emerald-700 dark:text-emerald-400">
              {state.success}
            </p>
          )}

          <Button
            type="submit"
            disabled={isPending}
            className="bg-[#0066CC] text-white hover:bg-[#0052A3]"
          >
            {isPending ? "Publication..." : "Publier l'annonce"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
