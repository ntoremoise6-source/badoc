"use client";

import * as React from "react";
import { useActionState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { saveCvAction, type CvFormState } from "@/app/mon-cv/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const MAX_BIO_LENGTH = 600;

export type ExperienceItem = {
  title: string;
  organization: string;
  period: string;
};

export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
};

export type TalentCv = {
  id: string;
  public_ref: string;
  visibility: "private" | "anonymized" | "public";
  first_name?: string | null;
  last_name?: string | null;
  title: string;
  location: string;
  availability: string;
  relocation_ready: boolean;
  bio: string;
  skills: string[];
  languages: string[];
  experiences: ExperienceItem[];
  educations: EducationItem[];
  is_verified: boolean;
};

const initialState: CvFormState = {};

export function CvBuilderForm({ initialCv }: { initialCv: TalentCv | null }) {
  const [state, formAction] = useActionState(saveCvAction, initialState);
  const [bio, setBio] = React.useState(initialCv?.bio ?? "");

  const [experiences, setExperiences] = React.useState<ExperienceItem[]>(
    initialCv?.experiences?.length
      ? initialCv.experiences
      : [{ title: "", organization: "", period: "" }]
  );

  const [educations, setEducations] = React.useState<EducationItem[]>(
    initialCv?.educations?.length
      ? initialCv.educations
      : [{ degree: "", institution: "", period: "" }]
  );

  return (
    <form
      id="cv-builder-form"
      action={formAction}
      className="w-full max-w-3xl space-y-6"
    >
      <input
        type="hidden"
        name="public_ref"
        value={initialCv?.public_ref ?? ""}
      />
      <input
        type="hidden"
        name="experiences"
        value={JSON.stringify(
          experiences.filter((e) => e.title.trim() !== "")
        )}
      />
      <input
        type="hidden"
        name="educations"
        value={JSON.stringify(
          educations.filter((ed) => ed.degree.trim() !== "")
        )}
      />

      {/* Bloc 1 : Visibilité et Profil */}
      <Card className="border-border/80">
        <CardHeader className="flex flex-row items-center justify-between gap-4">
          <div>
            <CardTitle className="text-lg">1. Profil &amp; Visibilité</CardTitle>
            <CardDescription>
              Votre CV reste privé tant que vous ne choisissez pas de le
              publier.
            </CardDescription>
          </div>
          {initialCv?.public_ref && (
            <Badge variant="outline" className="font-semibold tracking-wide">
              {initialCv.public_ref}
            </Badge>
          )}
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="visibility">Qui peut voir ce CV ?</Label>
            <select
              id="visibility"
              name="visibility"
              defaultValue={initialCv?.visibility ?? "private"}
              className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <option value="private">Privé (visible uniquement par vous)</option>
              <option value="anonymized">
                Anonymisé (visible par référence sans votre nom)
              </option>
              <option value="public">
                Public (visible par les recruteurs validés)
              </option>
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="first_name">Prénom</Label>
              <Input
                id="first_name"
                name="first_name"
                defaultValue={initialCv?.first_name ?? ""}
                placeholder="ex: Jean"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="last_name">Nom</Label>
              <Input
                id="last_name"
                name="last_name"
                defaultValue={initialCv?.last_name ?? ""}
                placeholder="ex: Ndayishimiye"
                required
              />
            </div>
          </div>
          <p className="-mt-2 text-xs text-muted-foreground">
            Votre prénom et votre nom sont automatiquement masqués aux
            recruteurs si vous choisissez le mode <strong>Anonymisé</strong>.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="title">Métier visé</Label>
              <Input
                id="title"
                name="title"
                defaultValue={initialCv?.title ?? ""}
                placeholder="ex: Ingénieure en génie civil"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="location">Résidence actuelle</Label>
              <Input
                id="location"
                name="location"
                defaultValue={initialCv?.location ?? ""}
                placeholder="ex: Bruxelles, Belgique"
                required
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="availability">Disponibilité</Label>
              <Input
                id="availability"
                name="availability"
                defaultValue={
                  initialCv?.availability ?? "Disponible immédiatement"
                }
              />
            </div>
            <div className="flex items-end pb-2">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  name="relocation_ready"
                  defaultChecked={initialCv?.relocation_ready ?? false}
                  className="h-4 w-4 rounded border-input"
                />
                Prêt(e) à m&apos;installer sur place
              </label>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor="bio">Présentation</Label>
              <span
                className={`text-xs font-medium ${
                  bio.length >= MAX_BIO_LENGTH
                    ? "text-[#C8102E]"
                    : bio.length >= MAX_BIO_LENGTH - 60
                      ? "text-amber-600 dark:text-amber-400"
                      : "text-muted-foreground"
                }`}
              >
                {bio.length} / {MAX_BIO_LENGTH} caractères
              </span>
            </div>
            <Textarea
              id="bio"
              name="bio"
              rows={4}
              maxLength={MAX_BIO_LENGTH}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Décrivez votre expérience et votre objectif..."
            />
            <p className="text-xs text-muted-foreground">
              200 à 600 caractères recommandés pour une lecture rapide par les
              recruteurs.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Bloc 2 : Compétences & Langues */}
      <Card className="border-border/80">
        <CardHeader>
          <CardTitle className="text-lg">2. Compétences &amp; Langues</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="skills">Compétences (séparées par virgules)</Label>
            <a
              href="https://esco.ec.europa.eu/fr/classification/occupation_main#overlayspin"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-[#0066CC] hover:underline"
            >
              Consulter la classification officielle des métiers &amp; compétences ESCO ↗
            </a>

            <Input
              id="skills"
              name="skills"
              defaultValue={initialCv?.skills?.join(", ") ?? ""}
              placeholder="Gestion de projet · Expert, CAO · Confirmé"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="languages">Langues (séparées par virgules)</Label>
            <Input
              id="languages"
              name="languages"
              defaultValue={initialCv?.languages?.join(", ") ?? ""}
              placeholder="Français C2, Anglais C1, Kirundi C2"
            />
          </div>
        </CardContent>
      </Card>

      {/* Bloc 3 : Expériences professionnelles */}
      <Card className="border-border/80">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">3. Expériences</CardTitle>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              setExperiences((prev) => [
                ...prev,
                { title: "", organization: "", period: "" },
              ])
            }
          >
            <Plus className="mr-1 h-4 w-4" /> Ajouter
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="grid gap-2 rounded-lg border p-3 sm:grid-cols-[1fr_1fr_140px_auto]"
            >
              <Input
                placeholder="Poste occupé"
                value={exp.title}
                onChange={(e) => {
                  const next = [...experiences];
                  next[idx].title = e.target.value;
                  setExperiences(next);
                }}
              />
              <Input
                placeholder="Entreprise / Organisation"
                value={exp.organization}
                onChange={(e) => {
                  const next = [...experiences];
                  next[idx].organization = e.target.value;
                  setExperiences(next);
                }}
              />
              <Input
                placeholder="2020 – 2026"
                value={exp.period}
                onChange={(e) => {
                  const next = [...experiences];
                  next[idx].period = e.target.value;
                  setExperiences(next);
                }}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() =>
                  setExperiences((prev) => prev.filter((_, i) => i !== idx))
                }
                aria-label="Supprimer"
              >
                <Trash2 className="h-4 w-4 text-muted-foreground" />
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Bloc 4 : Formations */}
      <Card className="border-border/80">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">4. Formations &amp; Diplômes</CardTitle>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              setEducations((prev) => [
                ...prev,
                { degree: "", institution: "", period: "" },
              ])
            }
          >
            <Plus className="mr-1 h-4 w-4" /> Ajouter
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {educations.map((edu, idx) => (
            <div
              key={idx}
              className="grid gap-2 rounded-lg border p-3 sm:grid-cols-[1fr_1fr_140px_auto]"
            >
              <Input
                placeholder="Diplôme obtenu"
                value={edu.degree}
                onChange={(e) => {
                  const next = [...educations];
                  next[idx].degree = e.target.value;
                  setEducations(next);
                }}
              />
              <Input
                placeholder="Université / École"
                value={edu.institution}
                onChange={(e) => {
                  const next = [...educations];
                  next[idx].institution = e.target.value;
                  setEducations(next);
                }}
              />
              <Input
                placeholder="2015 – 2019"
                value={edu.period}
                onChange={(e) => {
                  const next = [...educations];
                  next[idx].period = e.target.value;
                  setEducations(next);
                }}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() =>
                  setEducations((prev) => prev.filter((_, i) => i !== idx))
                }
                aria-label="Supprimer"
              >
                <Trash2 className="h-4 w-4 text-muted-foreground" />
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      {state.error && <p className="text-sm text-destructive">{state.error}</p>}
      {state.success && (
        <p className="text-sm text-emerald-600 dark:text-emerald-400">
          Votre CV a bien été enregistré dans Supabase !
        </p>
      )}
    </form>
  );
}
