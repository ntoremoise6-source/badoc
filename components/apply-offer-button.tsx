"use client";

import * as React from "react";
import Link from "next/link";
import { useActionState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { applyToOfferAction, type ApplyState } from "@/app/offres/actions";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const initialState: ApplyState = {};

export function ApplyOfferButton({
  offerId,
  isLoggedIn,
  alreadyApplied,
}: {
  offerId: string;
  isLoggedIn: boolean;
  alreadyApplied: boolean;
}) {
  const [open, setOpen] = React.useState(false);
  const [state, formAction, isPending] = useActionState(
    applyToOfferAction,
    initialState
  );

  if (alreadyApplied || state.success) {
    return (
      <Badge className="gap-1.5 bg-emerald-600/10 px-3 py-1.5 text-emerald-700 dark:text-emerald-400">
        <CheckCircle2 className="h-4 w-4" />
        Candidature envoyée
      </Badge>
    );
  }

  if (!isLoggedIn) {
    return (
      <Link
        href="/connexion"
        className={buttonVariants({
          size: "sm",
          variant: "outline",
        })}
      >
        Se connecter pour postuler
      </Link>
    );
  }

  return (
    <div className="space-y-3">
      <Button
        type="button"
        size="sm"
        onClick={() => setOpen((v) => !v)}
        className="bg-[#0066CC] text-white hover:bg-[#0052A3]"
      >
        <Send className="mr-2 h-4 w-4" />
        {open ? "Fermer" : "Postuler avec mon CV"}
      </Button>

      {open && (
        <form
          action={formAction}
          className="space-y-3 rounded-lg border bg-muted/30 p-3"
        >
          <input type="hidden" name="offerId" value={offerId} />
          <Textarea
            name="coverNote"
            rows={3}
            placeholder="Ajoutez un court message de motivation (optionnel)..."
          />
          {state.error && (
            <p className="text-xs text-destructive">{state.error}</p>
          )}
          <Button
            type="submit"
            size="sm"
            disabled={isPending}
            className="bg-[#0066CC] text-white hover:bg-[#0052A3]"
          >
            {isPending ? "Envoi..." : "Envoyer ma candidature"}
          </Button>
        </form>
      )}
    </div>
  );
}
