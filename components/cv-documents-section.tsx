"use client";

import { useActionState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Trash2,
  Upload,
  XCircle,
} from "lucide-react";
import {
  deleteDocumentAction,
  uploadDocumentAction,
  type DocFormState,
} from "@/app/mon-cv/doc-actions";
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

export type CvDocumentItem = {
  id: string;
  doc_type: string;
  label: string;
  storage_path: string;
  status: "pending" | "approved" | "rejected";
  signed_url: string | null;
};

const initialState: DocFormState = {};

export function CvDocumentsSection({
  documents,
}: {
  documents: CvDocumentItem[];
}) {
  const [state, formAction, isPending] = useActionState(
    uploadDocumentAction,
    initialState
  );

  return (
    <Card className="w-full max-w-3xl border-border/80">
      <CardHeader>
        <CardTitle className="text-lg">5. Justificatifs (PDF privé)</CardTitle>
        <CardDescription>
          Vos diplômes et attestations sont stockés dans un espace privé et
          vérifiés par notre équipe avant validation.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <form action={formAction} className="space-y-4 rounded-lg border p-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="doc_type">Type de document</Label>
              <select
                id="doc_type"
                name="doc_type"
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs"
              >
                <option value="diploma">Diplôme</option>
                <option value="employment_cert">Attestation d&apos;emploi</option>
                <option value="certification">Certification</option>
                <option value="language_test">Test de langue</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="label">Intitulé</Label>
              <Input
                id="label"
                name="label"
                placeholder="ex: Master en génie civil"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="file">Fichier PDF (max 1 Mo)</Label>
            <Input
              id="file"
              name="file"
              type="file"
              accept="application/pdf"
              required
            />
          </div>

          {state.error && (
            <p className="text-sm text-destructive">{state.error}</p>
          )}
          {state.success && (
            <p className="text-sm text-emerald-600 dark:text-emerald-400">
              Justificatif envoyé ! Statut : En attente de validation.
            </p>
          )}

          <Button type="submit" disabled={isPending} variant="secondary">
            <Upload className="mr-2 h-4 w-4" />
            {isPending ? "Envoi en cours..." : "Ajouter le justificatif"}
          </Button>
        </form>

        {/* Liste des justificatifs déjà envoyés */}
        <div className="space-y-2">
          {documents.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Aucun justificatif ajouté pour le moment.
            </p>
          ) : (
            documents.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3"
              >
                <div className="flex items-center gap-2.5">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">{doc.label}</span>
                </div>

                <div className="flex items-center gap-2">
                  {doc.status === "approved" && (
                    <Badge className="gap-1 bg-emerald-600/10 text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" /> Validé
                    </Badge>
                  )}
                  {doc.status === "pending" && (
                    <Badge variant="secondary" className="gap-1">
                      <Clock className="h-3 w-3" /> En attente
                    </Badge>
                  )}
                  {doc.status === "rejected" && (
                    <Badge variant="destructive" className="gap-1">
                      <XCircle className="h-3 w-3" /> Refusé
                    </Badge>
                  )}

                  {doc.signed_url && (
                    <a
                      href={doc.signed_url}
                      target="_blank"
                      rel="noreferrer"
                      className={buttonVariants({ variant: "ghost", size: "sm" })}
                    >
                      <ExternalLink className="mr-1 h-3.5 w-3.5" />
                      Voir
                    </a>
                  )}

                  <form action={deleteDocumentAction}>
                    <input type="hidden" name="docId" value={doc.id} />
                    <input
                      type="hidden"
                      name="storagePath"
                      value={doc.storage_path}
                    />
                    <Button
                      type="submit"
                      variant="ghost"
                      size="icon"
                      aria-label="Supprimer"
                    >
                      <Trash2 className="h-4 w-4 text-muted-foreground" />
                    </Button>
                  </form>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
