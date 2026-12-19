"use client";

import * as React from "react";
import Link from "next/link";
import { useActionState } from "react";
import { Mail, MapPin, ShieldCheck, User } from "lucide-react";
import {
  sendTalentMessageAction,
  type ContactState,
} from "@/app/recruteurs/actions";
import { useLanguage } from "@/components/language-provider";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getLanguageLevelMeta, parseLanguageEntry } from "@/lib/cv-options";

export type SearchableCv = {
  id: string;
  user_id: string;
  public_ref: string;
  visibility: "anonymized" | "public";
  first_name?: string | null;
  last_name?: string | null;
  title: string;
  location: string;
  country?: string | null;
  city?: string | null;
  availability: string;
  relocation_ready?: boolean;
  skills: string[];
  languages: string[];
  is_verified: boolean;
};

const initialState: ContactState = {};

const GLASS_LIGHT =
  "border border-slate-200/80 bg-white/75 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_10px_30px_-15px_rgba(11,37,69,0.12)] dark:border-white/10 dark:bg-slate-900/55 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_14px_34px_-16px_rgba(0,0,0,0.5)]";

export function RecruiterTalentCard({ cv }: { cv: SearchableCv }) {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const [open, setOpen] = React.useState(false);
  const [state, formAction, isPending] = useActionState(
    sendTalentMessageAction,
    initialState
  );

  const fullName =
    cv.visibility === "public"
      ? [cv.first_name, cv.last_name].filter(Boolean).join(" ").trim()
      : "";

  return (
    <article
      className={`group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl ${GLASS_LIGHT}`}
    >
      <div className="pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full bg-[#0066CC]/10 blur-2xl" />

      <div className="relative space-y-4">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge
              variant="outline"
              className="rounded-full border-slate-300/80 bg-white/60 px-3 py-0.5 text-xs font-semibold tracking-wide text-foreground dark:border-white/15 dark:bg-white/6"
            >
              {cv.public_ref} ·{" "}
              {cv.visibility === "anonymized"
                ? isEn
                  ? "Anonymized"
                  : "Anonyme"
                : "Public"}
            </Badge>
            {cv.is_verified && (
              <Badge className="gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                {isEn ? "Verified" : "Vérifié"}
              </Badge>
            )}
          </div>

          <div className="space-y-1">
            {fullName && (
              <p className="flex items-center gap-1.5 text-sm font-semibold text-[#0066CC] dark:text-sky-400">
                <User className="h-3.5 w-3.5 shrink-0" />
                {fullName}
              </p>
            )}
            <h3 className="text-lg font-bold text-foreground">{cv.title}</h3>
          </div>

          <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 text-[#C8102E]" />
            {cv.location} · {cv.availability}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {cv.skills.slice(0, 4).map((skill) => (
            <Badge
              key={skill}
              variant="secondary"
              className="rounded-full text-xs font-medium"
            >
              {skill}
            </Badge>
          ))}
        </div>

        {cv.languages && cv.languages.length > 0 && (
          <div className="space-y-1.5 pt-0.5">
            {cv.languages.slice(0, 3).map((raw) => {
              const parsed = parseLanguageEntry(raw);
              const meta = getLanguageLevelMeta(parsed.level);
              return (
                <div
                  key={raw}
                  className="flex items-center justify-between gap-2 text-xs"
                  title={`${parsed.name} — ${meta.display}`}
                >
                  <span className="truncate font-medium text-muted-foreground">
                    {parsed.name || raw}
                  </span>
                  <div className="flex shrink-0 items-center gap-1">
                    {[1, 2, 3, 4, 5].map((segment) => (
                      <span
                        key={segment}
                        className={`h-1.5 w-3.5 rounded-full ${
                          segment <= parsed.level
                            ? "bg-[#0066CC]"
                            : "bg-slate-200 dark:bg-slate-700"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="flex flex-wrap gap-2 pt-1">
          <Link
            href={`/recruteurs/${cv.id}`}
            className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-300/80 bg-white/70 px-3.5 text-xs font-semibold text-foreground transition-colors hover:bg-slate-100 dark:border-white/15 dark:bg-white/6 dark:hover:bg-white/12"
          >
            {isEn ? "View full CV" : "Voir le CV complet"}
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={`inline-flex h-9 items-center justify-center rounded-xl px-3.5 text-xs font-semibold transition-colors ${
              open
                ? "border border-slate-300/80 bg-white/70 text-foreground hover:bg-slate-100 dark:border-white/15 dark:bg-white/6 dark:hover:bg-white/12"
                : "bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/25 hover:bg-[#0052A3]"
            }`}
          >
            <Mail className="mr-1.5 h-3.5 w-3.5" />
            {open
              ? isEn
                ? "Close"
                : "Fermer"
              : isEn
                ? "Contact profile"
                : "Contacter ce profil"}
          </button>
        </div>

        {open && (
          <form
            action={formAction}
            className="space-y-3 rounded-2xl border border-slate-200/80 bg-slate-100/75 p-4 backdrop-blur-sm dark:border-white/10 dark:bg-white/5"
          >
            <input type="hidden" name="talent_user_id" value={cv.user_id} />
            <input type="hidden" name="cv_ref" value={cv.public_ref} />

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <Label htmlFor={`name-${cv.id}`}>
                  {isEn ? "Your name" : "Votre nom"}
                </Label>
                <Input
                  id={`name-${cv.id}`}
                  name="sender_name"
                  required
                  className="h-9 rounded-xl bg-white/85 dark:bg-slate-950/60"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor={`org-${cv.id}`}>
                  {isEn ? "Organization" : "Organisation"}
                </Label>
                <Input
                  id={`org-${cv.id}`}
                  name="sender_org"
                  className="h-9 rounded-xl bg-white/85 dark:bg-slate-950/60"
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor={`email-${cv.id}`}>
                {isEn ? "Your reply email" : "Votre email de réponse"}
              </Label>
              <Input
                id={`email-${cv.id}`}
                name="sender_email"
                type="email"
                required
                className="h-9 rounded-xl bg-white/85 dark:bg-slate-950/60"
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor={`msg-${cv.id}`}>
                {isEn ? "Message to talent" : "Message au talent"}
              </Label>
              <Textarea
                id={`msg-${cv.id}`}
                name="message"
                rows={3}
                placeholder={
                  isEn
                    ? "Describe your opportunity or propose an interview..."
                    : "Décrivez votre besoin ou proposez un entretien..."
                }
                required
                className="rounded-xl bg-white/85 dark:bg-slate-950/60"
              />
            </div>

            {state.error && (
              <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-2.5 text-xs font-medium text-red-700 dark:text-red-300">
                {state.error}
              </p>
            )}
            {state.success && (
              <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                {isEn
                  ? "Message sent! The talent will receive it in their member space."
                  : "Message envoyé ! Le talent le recevra dans son espace membre."}
              </p>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="inline-flex h-9 items-center justify-center rounded-xl bg-[#0066CC] px-4 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#0052A3] disabled:opacity-60"
            >
              {isPending
                ? isEn
                  ? "Sending..."
                  : "Envoi..."
                : isEn
                  ? "Send message"
                  : "Envoyer le message"}
            </button>
          </form>
        )}
      </div>
    </article>
  );
}
