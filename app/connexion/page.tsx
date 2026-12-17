"use client";

import * as React from "react";
import { useActionState } from "react";
import Link from "next/link";
import { Building2, ShieldCheck, User } from "lucide-react";
import {
  signInAction,
  signUpAction,
  type AuthState,
} from "@/app/connexion/actions";
import { useLanguage } from "@/components/language-provider";
import { Badge } from "@/components/ui/badge";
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
    <main className="min-h-[calc(100vh-4rem)] overflow-x-clip bg-slate-100 dark:bg-slate-900/70">
      {/* Bandeau d'en-tête bleu profond */}
      <section className="bg-[#0B2545] py-12 text-white">
        <div className="mx-auto max-w-md space-y-3 px-4 text-center sm:px-6">
          <Badge className="rounded-full bg-[#EAB308] px-3.5 py-1 text-xs font-bold tracking-wide text-slate-950 uppercase shadow-sm">
            {isEn ? "Member Space" : "Espace Membre BADOC"}
          </Badge>
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {isEn ? "Sign in or create an account" : "Connexion ou inscription"}
          </h1>
          <p className="text-sm text-blue-100/85">
            {isEn
              ? "Access your talent CV or your recruiter dashboard."
              : "Accédez à votre espace Talent ou à votre espace Recruteur."}
          </p>
        </div>
      </section>

      {/* Ligne tricolore BADOC */}
      <div className="grid h-1 w-full grid-cols-3">
        <div className="bg-[#0066CC]" />
        <div className="bg-[#EAB308]" />
        <div className="bg-[#C8102E]" />
      </div>

      {/* Carte d'authentification */}
      <div className="mx-auto max-w-md px-4 py-10 sm:px-6">
        <Card className="rounded-2xl border border-border/80 border-t-4 border-t-[#0066CC] bg-card shadow-xl shadow-[#0B2545]/10 dark:shadow-black/40">
          <CardContent className="pt-6">
            <Tabs defaultValue="login" className="space-y-5">
              <TabsList className="grid w-full grid-cols-2 rounded-xl bg-muted p-1">
                <TabsTrigger value="login" className="rounded-lg font-semibold">
                  {isEn ? "Sign in" : "Connexion"}
                </TabsTrigger>
                <TabsTrigger value="signup" className="rounded-lg font-semibold">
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
                      className="h-10 rounded-xl"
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
                      className="h-10 rounded-xl"
                    />
                  </div>

                  {signInState.error && (
                    <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs font-medium text-red-700 dark:text-red-300">
                      {signInState.error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={signInPending}
                    className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#0066CC] px-5 text-sm font-semibold text-white shadow-md shadow-[#0066CC]/25 transition-colors hover:bg-[#0052A3] disabled:opacity-60"
                  >
                    {signInPending
                      ? isEn
                        ? "Signing in..."
                        : "Connexion..."
                      : isEn
                        ? "Sign in"
                        : "Se connecter"}
                  </button>
                </form>
              </TabsContent>

              {/* Onglet Inscription */}
              <TabsContent value="signup">
                <form action={signUpFormAction} className="space-y-4">
                  <input type="hidden" name="role" value={role} />

                  {/* Choix du type de compte */}
                  <div className="space-y-2">
                    <Label>{isEn ? "Account type" : "Type de compte"}</Label>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setRole("talent")}
                        className={`inline-flex h-10 items-center justify-center rounded-xl border text-sm font-semibold transition-all ${
                          role === "talent"
                            ? "border-[#0066CC] bg-[#0066CC] text-white shadow-sm shadow-[#0066CC]/30"
                            : "border-border bg-background text-foreground hover:border-[#0066CC]/50 hover:bg-[#0066CC]/5"
                        }`}
                      >
                        <User className="mr-2 h-4 w-4" />
                        Talent
                      </button>
                      <button
                        type="button"
                        onClick={() => setRole("recruiter")}
                        className={`inline-flex h-10 items-center justify-center rounded-xl border text-sm font-semibold transition-all ${
                          role === "recruiter"
                            ? "border-[#C8102E] bg-[#C8102E] text-white shadow-sm shadow-[#C8102E]/30"
                            : "border-border bg-background text-foreground hover:border-[#C8102E]/50 hover:bg-[#C8102E]/5"
                        }`}
                      >
                        <Building2 className="mr-2 h-4 w-4" />
                        {isEn ? "Recruiter" : "Recruteur"}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="firstName">
                        {isEn ? "First name" : "Prénom"}
                      </Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        required
                        className="h-10 rounded-xl"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="lastName">
                        {isEn ? "Last name" : "Nom"}
                      </Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        required
                        className="h-10 rounded-xl"
                      />
                    </div>
                  </div>

                  {role === "recruiter" && (
                    <Card className="rounded-xl border border-[#C8102E]/30 border-l-4 border-l-[#C8102E] bg-[#C8102E]/6">
                      <CardHeader className="pb-2 pt-4">
                        <CardTitle className="flex items-center gap-2 text-sm font-bold">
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
                            className="h-10 rounded-xl bg-background"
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
                            className="h-10 rounded-xl bg-background"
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
                      className="h-10 rounded-xl"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="signup-password">
                      {isEn
                        ? "Password (min. 6 chars)"
                        : "Mot de passe (6 car. min.)"}
                    </Label>
                    <Input
                      id="signup-password"
                      name="password"
                      type="password"
                      minLength={6}
                      required
                      placeholder="••••••••"
                      className="h-10 rounded-xl"
                    />
                  </div>

                  {/* Bloc de consentements obligatoires */}
                  <div className="space-y-3 rounded-xl border border-border/80 bg-muted/40 p-4">
                    <p className="text-sm font-bold text-foreground">
                      {isEn
                        ? "To create your account"
                        : "Pour créer votre compte"}
                    </p>

                    <label
                      htmlFor="acceptTerms"
                      className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-foreground/90"
                    >
                      <input
                        id="acceptTerms"
                        name="acceptTerms"
                        type="checkbox"
                        required
                        className="mt-0.5 h-4 w-4 shrink-0 rounded border-border accent-[#0066CC]"
                      />
                      <span>
                        {isEn
                          ? "I accept the terms of use."
                          : "J'accepte les conditions générales d'utilisation."}
                      </span>
                    </label>

                    <label
                      htmlFor="acceptPrivacy"
                      className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-foreground/90"
                    >
                      <input
                        id="acceptPrivacy"
                        name="acceptPrivacy"
                        type="checkbox"
                        required
                        className="mt-0.5 h-4 w-4 shrink-0 rounded border-border accent-[#0066CC]"
                      />
                      <span>
                        {isEn
                          ? "I have read the privacy policy."
                          : "J'ai lu la politique de confidentialité."}
                      </span>
                    </label>

                    {role === "talent" && (
                      <label
                        htmlFor="acceptCvSharing"
                        className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-foreground/90"
                      >
                        <input
                          id="acceptCvSharing"
                          name="acceptCvSharing"
                          type="checkbox"
                          required
                          className="mt-0.5 h-4 w-4 shrink-0 rounded border-border accent-[#0066CC]"
                        />
                        <span>
                          {isEn
                            ? "I agree that verified recruiters, organizations, and administrations may view my CV according to the visibility I choose."
                            : "J'accepte que les recruteurs, organismes et administrations validés consultent mon CV, selon la visibilité que je choisis."}
                        </span>
                      </label>
                    )}

                    <p className="pt-1 text-xs text-muted-foreground">
                      <Link
                        href="/cgu"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#0066CC] underline underline-offset-2 hover:text-[#0052A3] dark:text-sky-400"
                      >
                        {isEn ? "Terms of use" : "Conditions générales"}
                      </Link>
                      {" · "}
                      <Link
                        href="/confidentialite"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#0066CC] underline underline-offset-2 hover:text-[#0052A3] dark:text-sky-400"
                      >
                        {isEn ? "Privacy policy" : "Confidentialité"}
                      </Link>
                    </p>
                  </div>

                  {signUpState.error && (
                    <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs font-medium text-red-700 dark:text-red-300">
                      {signUpState.error}
                    </p>
                  )}

                  {signUpState.message && (
                    <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                      {signUpState.message}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={signUpPending}
                    className={`inline-flex h-11 w-full items-center justify-center rounded-xl px-5 text-sm font-semibold text-white shadow-md transition-colors disabled:opacity-60 ${
                      role === "recruiter"
                        ? "bg-[#C8102E] shadow-[#C8102E]/25 hover:bg-red-700"
                        : "bg-[#0066CC] shadow-[#0066CC]/25 hover:bg-[#0052A3]"
                    }`}
                  >
                    {signUpPending
                      ? isEn
                        ? "Creating..."
                        : "Création..."
                      : isEn
                        ? "Create account"
                        : "Créer mon compte"}
                  </button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
