"use client";

import { useLanguage } from "@/components/language-provider";
import * as React from "react";
import Link from "next/link";
import { useActionState } from "react";
import { Mail, MapPin, ShieldCheck } from "lucide-react";
import {
  sendTalentMessageAction,
  type ContactState,
} from "@/app/recruteurs/actions";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";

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

export type SearchableCv = {
  id: string;
  user_id: string;
  public_ref: string;
  visibility: "anonymized" | "public";
  title: string;
  location: string;
  availability: string;
  skills: string[];
  languages: string[];
  is_verified: boolean;
};

const initialState: ContactState = {};

export function RecruiterTalentCard({ cv }: { cv: SearchableCv }) {
    const { lang } = useLanguage();
const isEn = lang === "en";
  const [open, setOpen] = React.useState(false);
  const [state, formAction, isPending] = useActionState(
    sendTalentMessageAction,
    initialState
  );

  return (
    <Card className="border-border/80 transition-all hover:border-[#0066CC]/40">
      <CardHeader className="space-y-2 pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="outline" className="font-semibold tracking-wide">
            {cv.public_ref} ·{" "}
            {cv.visibility === "anonymized" ? "Anonyme" : "Public"}
          </Badge>
          {cv.is_verified && (
            <Badge className="gap-1 bg-emerald-600/10 text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              Vérifié
            </Badge>
          )}
        </div>
        <CardTitle className="text-lg">{cv.title}</CardTitle>
        <CardDescription className="flex items-center gap-1.5 text-xs">
          <MapPin className="h-3.5 w-3.5" />
          {cv.location} · {cv.availability}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {cv.skills.slice(0, 4).map((skill) => (
            <Badge key={skill} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href={`/recruteurs/${cv.id}`}
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Voir le CV complet
          </Link>

          <Button
            type="button"
            variant={open ? "outline" : "default"}
            size="sm"
            onClick={() => setOpen((v) => !v)}
            className={
              open ? "" : "bg-[#0066CC] text-white hover:bg-[#0052A3]"
            }
          >
            <Mail className="mr-2 h-4 w-4" />
            {open ? "Fermer" : "Contacter ce profil"}
          </Button>
        </div>


        {open && (
          <form
            action={formAction}
            className="space-y-3 rounded-lg border bg-muted/30 p-4"
          >
            <input type="hidden" name="talent_user_id" value={cv.user_id} />
            <input type="hidden" name="cv_ref" value={cv.public_ref} />

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <Label htmlFor={`name-${cv.id}`}>Votre nom</Label>
                <Input id={`name-${cv.id}`} name="sender_name" required />
              </div>
              <div className="space-y-1">
                <Label htmlFor={`org-${cv.id}`}>Organisation</Label>
                <Input id={`org-${cv.id}`} name="sender_org" />
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor={`email-${cv.id}`}>Votre email de réponse</Label>
              <Input
                id={`email-${cv.id}`}
                name="sender_email"
                type="email"
                required
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor={`msg-${cv.id}`}>Message au talent</Label>
              <Textarea
                id={`msg-${cv.id}`}
                name="message"
                rows={3}
                placeholder="Décrivez votre besoin ou proposez un entretien..."
                required
              />
            </div>

            {state.error && (
              <p className="text-xs text-destructive">{state.error}</p>
            )}
            {state.success && (
              <p className="text-xs text-emerald-600 dark:text-emerald-400">
                Message envoyé ! Le talent le recevra dans son espace membre.
              </p>
            )}

            <Button type="submit" size="sm" disabled={isPending}>
              {isPending ? "Envoi..." : "Envoyer le message"}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
