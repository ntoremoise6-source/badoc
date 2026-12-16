"use client";

import { useActionState } from "react";
import { createProfileAction, type FormState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const initialState: FormState = {};

export function CreateProfileForm() {
  const [state, formAction, isPending] = useActionState(
    createProfileAction,
    initialState
  );

  return (
    <Card className="w-full max-w-2xl border-border/80 shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg">Ajouter un nouveau profil</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="title">Métier visé</Label>
              <Input
                id="title"
                name="title"
                placeholder="ex: Médecin généraliste"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="location">Ville, Pays</Label>
              <Input
                id="location"
                name="location"
                placeholder="ex: Bujumbura, Burundi"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="availability">Disponibilité</Label>
            <Input
              id="availability"
              name="availability"
              defaultValue="Disponible immédiatement"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="bio">Présentation</Label>
            <Textarea
              id="bio"
              name="bio"
              rows={3}
              placeholder="Résumez votre parcours et votre objectif..."
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="skills">Compétences (séparées par des virgules)</Label>
              <Input
                id="skills"
                name="skills"
                placeholder="Gestion de projet · Expert, Audit · Confirmé"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="languages">Langues (séparées par des virgules)</Label>
              <Input
                id="languages"
                name="languages"
                placeholder="Français C2, Anglais B2, Kirundi C2"
              />
            </div>
          </div>

          {state.error && (
            <p className="text-sm text-destructive">{state.error}</p>
          )}
          {state.success && (
            <p className="text-sm text-emerald-600 dark:text-emerald-400">
              Profil enregistré dans Supabase !
            </p>
          )}

          <Button type="submit" disabled={isPending} className="w-full">
            {isPending ? "Enregistrement..." : "Enregistrer le profil"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
