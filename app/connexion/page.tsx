"use client";

import * as React from "react";
import { useActionState } from "react";
import { Building2, ShieldCheck, User } from "lucide-react";
import { signInAction, signUpAction, type AuthState } from "@/app/connexion/actions";
import { useLanguage } from "@/components/language-provider";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const initialState: AuthState = {};

export default function ConnexionPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const [role, setRole] = React.useState<"talent" | "recruiter">("talent");
  const [signInState, signInFormAction, signInPending] = useActionState(
    signInAction,
    initialState
  );
  const [signUpState, signUpFormAction, signUpPending] = useActionState(
    signUpAction,
    initialState
  );

  return (
    <main className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <div className="mb-6 space-y-2 text-center">
        <Badge className="bg-[#0066CC]/10 text-[#0066CC]">
          {isEn ? "Member Space" : "Espace Membre BADOC"}
        </Badge>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {isEn ? "Sign in or create an account" : "Connexion ou inscription"}
        </h1>
        <p className="text-sm text-muted-foreground">
          {isEn
            ? "Access your talent CV or your recruiter dashboard."
            : "Accédez à votre espace Talent ou à votre espace Recruteur."}
        </p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <Tabs defaultValue="login" className="space-y-5">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">
                {isEn ? "Sign in" : "Connexion"}
              </TabsTrigger>
              <TabsTrigger value="signup">
                {isEn ? "Sign up" : "Inscription"}
              </TabsTrigger>
            </TabsList>

            {/* Onglet Connexion */}
            <TabsContent value="login">
              <form action={signInFormAction} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="login-email">E-mail</Label>
                  <Input
                    id="login-email"
                    name="email"
                    type="email"
                    required
                    placeholder="nom@exemple.com"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="login-password">
                    {isEn ? "Password" : "Mot de passe"}
                  </Label>
                  <Input
                    id="login-password"
                    name="password"
                    type="password"
                    required
                    placeholder="••••••••"
                  />
                </div>

                {signInState.error && (
                  <p className="rounded-md bg-destructive/10 p-2.5 text-xs text-destructive">
                    {signInState.error}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={signInPending}
                  className="w-full bg-[#0066CC] text-white hover:bg-[#0052A3]"
                >
                  {signInPending
                    ? isEn
                      ? "Signing in..."
                      : "Connexion..."
                    : isEn
                      ? "Sign in"
                      : "Se connecter"}
                </Button>
              </form>
            </TabsContent>

            {/* Onglet Inscription */}
            <TabsContent value="signup">
              <form action={signUpFormAction} className="space-y-4">
                <input type="hidden" name="role" value={role} />

                {/* Choix du type de compte */}
                <div className="space-y-2">
                  <Label>{isEn ? "Account type" : "Type de compte"}</Label>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      type="button"
                      variant={role === "talent" ? "default" : "outline"}
                      onClick={() => setRole("talent")}
                      className={
                        role === "talent"
                          ? "bg-[#0066CC] text-white hover:bg-[#0052A3]"
                          : ""
                      }
                    >
                      <User className="mr-2 h-4 w-4" />
                      Talent
                    </Button>
                    <Button
                      type="button"
                      variant={role === "recruiter" ? "default" : "outline"}
                      onClick={() => setRole("recruiter")}
                      className={
                        role === "recruiter"
                          ? "bg-[#C8102E] text-white hover:bg-[#A50D26]"
                          : ""
                      }
                    >
                      <Building2 className="mr-2 h-4 w-4" />
                      {isEn ? "Recruiter" : "Recruteur"}
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="firstName">
                      {isEn ? "First name" : "Prénom"}
                    </Label>
                    <Input id="firstName" name="firstName" required />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="lastName">
                      {isEn ? "Last name" : "Nom"}
                    </Label>
                    <Input id="lastName" name="lastName" required />
                  </div>
                </div>

                {role === "recruiter" && (
                  <Card className="border-[#C8102E]/25 bg-[#C8102E]/5">
                    <CardHeader className="pb-2 pt-4">
                      <CardTitle className="flex items-center gap-2 text-sm">
                        <ShieldCheck className="h-4 w-4 text-[#C8102E]" />
                        {isEn
                          ? "Organization verification"
                          : "Vérification de votre organisation"}
                      </CardTitle>
                      <CardDescription className="text-xs">
                        {isEn
                          ? "Recruiter accounts are reviewed by BADOC before publishing job offers."
                          : "Les comptes recruteurs sont validés par l'équipe BADOC avant de pouvoir publier des annonces."}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3 pb-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="companyName">
                          {isEn
                            ? "Company / Organization *"
                            : "Entreprise / Organisation *"}
                        </Label>
                        <Input
                          id="companyName"
                          name="companyName"
                          required={role === "recruiter"}
                          placeholder="Ex: Banque de l'Est"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="companyWebsite">
                          {isEn
                            ? "Website or LinkedIn"
                            : "Site web ou page LinkedIn"}
                        </Label>
                        <Input
                          id="companyWebsite"
                          name="companyWebsite"
                          placeholder="https://..."
                        />
                      </div>
                    </CardContent>
                  </Card>
                )}

                <div className="space-y-1.5">
                  <Label htmlFor="signup-email">E-mail</Label>
                  <Input
                    id="signup-email"
                    name="email"
                    type="email"
                    required
                    placeholder="nom@exemple.com"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="signup-password">
                    {isEn ? "Password (min. 6 chars)" : "Mot de passe (6 car. min.)"}
                  </Label>
                  <Input
                    id="signup-password"
                    name="password"
                    type="password"
                    minLength={6}
                    required
                    placeholder="••••••••"
                  />
                </div>

                {signUpState.error && (
                  <p className="rounded-md bg-destructive/10 p-2.5 text-xs text-destructive">
                    {signUpState.error}
                  </p>
                )}

                {signUpState.message && (
                  <p className="rounded-md bg-emerald-600/10 p-2.5 text-xs text-emerald-700 dark:text-emerald-400">
                    {signUpState.message}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={signUpPending}
                  className="w-full bg-[#0066CC] text-white hover:bg-[#0052A3]"
                >
                  {signUpPending
                    ? isEn
                      ? "Creating..."
                      : "Création..."
                    : isEn
                      ? "Create account"
                      : "Créer mon compte"}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </main>
  );
}
