import { CheckCircle2, Clock, MapPin, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export type DemoProfile = {
  id: string;
  public_ref: string;
  title: string;
  location: string;
  availability: string;
  bio: string;
  skills: string[];
  languages: string[];
  is_verified: boolean;
};

export function ProfilePreviewCard({ profile }: { profile: DemoProfile }) {
  return (
    <Card className="w-full max-w-2xl border-border/80 shadow-sm">
      <CardHeader className="space-y-3 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="outline" className="font-mono text-xs">
            {profile.public_ref}
          </Badge>
          {profile.is_verified && (
            <Badge className="gap-1 bg-emerald-600/10 text-emerald-700 hover:bg-emerald-600/15 dark:text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              Profil validé
            </Badge>
          )}
        </div>

        <div>
          <CardTitle className="text-xl tracking-tight">
            {profile.title}
          </CardTitle>
          <CardDescription className="mt-1 flex items-center gap-1.5 text-sm">
            <MapPin className="h-3.5 w-3.5" />
            {profile.location} · {profile.availability}
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent>
        <Tabs defaultValue="profil" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="profil">1. Profil</TabsTrigger>
            <TabsTrigger value="parcours">2. Parcours</TabsTrigger>
            <TabsTrigger value="verification">3. Vérification</TabsTrigger>
          </TabsList>

          <TabsContent value="profil" className="mt-4 space-y-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {profile.bio}
            </p>

            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Compétences ESCO
              </p>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Langues
              </p>
              <div className="flex flex-wrap gap-2 text-xs">
                {profile.languages.map((lang) => (
                  <Badge key={lang} variant="outline">
                    {lang}
                  </Badge>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="parcours" className="mt-4 space-y-3">
            <div className="rounded-lg border p-3">
              <p className="text-sm font-medium">
                Cheffe de projet ouvrages d&apos;art
              </p>
              <p className="text-xs text-muted-foreground">
                2019 – aujourd&apos;hui · Bureau d&apos;études · Bruxelles
              </p>
            </div>
            <div className="rounded-lg border p-3">
              <p className="text-sm font-medium">Master en ingénierie civile</p>
              <p className="text-xs text-muted-foreground">
                2009 – 2014 · Université · Liège
              </p>
            </div>
          </TabsContent>

          <TabsContent value="verification" className="mt-4 space-y-2">
            <div className="flex items-center justify-between rounded-lg border p-3 text-sm">
              <span>Diplôme — Master en ingénierie civile</span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" /> Validé
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3 text-sm">
              <span>Test de langue — Néerlandais B1</span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-600 dark:text-amber-400">
                <Clock className="h-3.5 w-3.5" /> En attente
              </span>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
