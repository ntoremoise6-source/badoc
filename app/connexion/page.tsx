"use client";

import * as React from "react";
import { useActionState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  ShieldCheck,
  User,
} from "lucide-react";
import {
  requestPasswordResetAction,
  signInAction,
  signUpAction,
  type AuthState,
} from "@/app/connexion/actions";
import { useLanguage } from "@/components/language-provider";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const initialState: AuthState = {};

const GLASS_LIGHT =
  "border border-slate-200/80 bg-white/80 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_20px_50px_-20px_rgba(11,37,69,0.18)] dark:border-white/10 dark:bg-slate-900/60 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_20px_50px_-20px_rgba(0,0,0,0.6)]";

function HeroFlowLines() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1440 280"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M-60 220 C 300 60, 700 260, 1100 100 C 1280 30, 1400 75, 1500 30"
        stroke="url(#authHeroLine)"
        strokeWidth="1.25"
        strokeOpacity="0.4"
      />
      <path
        d="M-40 80 C 360 240, 780 20, 1200 180"
        stroke="#EAB308"
        strokeWidth="1"
        strokeOpacity="0.28"
      />
      <circle cx="1100" cy="100" r="3" fill="#EAB308" fillOpacity="0.72" />
      <circle cx="360" cy="148" r="2.5" fill="#38BDF8" fillOpacity="0.68" />
      <defs>
        <linearGradient
          id="authHeroLine"
          x1="0"
          y1="0"
          x2="1440"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#0066CC" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#C8102E" stopOpacity="0.55" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function LightFlowLines() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1440 700"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M-80 200 C 260 60, 620 340, 980 160 C 1220 40, 1360 150, 1520 90"
        stroke="#0066CC"
        strokeWidth="1.2"
        strokeOpacity="0.14"
      />
      <path
        d="M-60 520 C 320 340, 700 600, 1120 410 C 1300 330, 1410 400, 1520 350"
        stroke="#EAB308"
        strokeWidth="1.1"
        strokeOpacity="0.18"
      />
      <circle cx="980" cy="160" r="3" fill="#0066CC" fillOpacity="0.32" />
      <circle cx="1120" cy="410" r="3" fill="#EAB308" fillOpacity="0.4" />
    </svg>
  );
}

function ConfirmationBanner({ isEn }: { isEn: boolean }) {
  const searchParams = useSearchParams();
  const confirmed = searchParams.get("confirmed") === "1";
  const linkError = searchParams.get("error") === "lien_invalide";

  if (confirmed) {
    return (
      <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-emerald-500/35 bg-emerald-500/12 p-3.5 text-xs font-medium text-emerald-800 dark:text-emerald-300">
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
        <span>
          {isEn
            ? "Your email address has been confirmed! You can now sign in below."
            : "Votre adresse e-mail a bien été confirmée ! Vous pouvez maintenant vous connecter ci-dessous."}
        </span>
      </div>
    );
  }

  if (linkError) {
    return (
      <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-amber-500/40 bg-[#EAB308]/15 p-3.5 text-xs font-medium text-amber-900 dark:text-amber-300">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
        <span>
          {isEn
            ? "This confirmation link has expired or is invalid. If your account is already confirmed, sign in directly below."
            : "Ce lien de confirmation a expiré ou n'est plus valide. Si votre compte est déjà confirmé, connectez-vous directement ci-dessous."}
        </span>
      </div>
    );
  }

  return null;
}

export default function ConnexionPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const [role, setRole] = React.useState<"talent" | "recruiter">("talent");
  const [showForgot, setShowForgot] = React.useState(false);

  const [showLoginPwd, setShowLoginPwd] = React.useState(false);
  const [showSignupPwd, setShowSignupPwd] = React.useState(false);
  const [showSignupConfirm, setShowSignupConfirm] = React.useState(false);

  const [signInState, signInFormAction, signInPending] = useActionState(
    signInAction,
    initialState
  );
  const [signUpState, signUpFormAction, signUpPending] = useActionState(
    signUpAction,
    initialState
  );
  const [resetState, resetFormAction, resetPending] = useActionState(
    requestPasswordResetAction,
    initialState
  );

  return (
    <main className="min-h-[calc(100vh-4rem)] overflow-x-clip bg-slate-50 dark:bg-slate-950/90">
      {/* Bandeau d'en-tête atmosphérique #0B2545 */}
      <section className="relative overflow-hidden bg-[#0B2545] py-12 text-white sm:py-14">
        <div className="pointer-events-none absolute -top-20 -left-20 h-64 w-64 rounded-full bg-[#0066CC]/32 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 -bottom-16 h-64 w-64 rounded-full bg-[#C8102E]/24 blur-3xl" />
        <HeroFlowLines />

        <div className="relative mx-auto max-w-md space-y-3 px-4 text-center sm:px-6">
          <Badge className="rounded-full bg-[#EAB308] px-3.5 py-1 text-xs font-bold tracking-wide text-slate-950 uppercase shadow-md shadow-[#EAB308]/25">
            {isEn ? "Member Space" : "Espace Membre BADOC"}
          </Badge>
          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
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

      {/* Carte d'authentification liquid mirror + lignes fluides */}
      <section className="relative overflow-hidden py-10 sm:py-12">
        <div className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-[#0066CC]/10 blur-3xl dark:bg-[#0066CC]/16" />
        <div className="pointer-events-none absolute right-1/4 bottom-0 h-72 w-72 rounded-full bg-[#EAB308]/10 blur-3xl dark:bg-[#EAB308]/12" />
        <LightFlowLines />

        <div className="relative mx-auto max-w-md px-4 sm:px-6">
          <div className={`rounded-3xl p-6 sm:p-7 ${GLASS_LIGHT}`}>
            <React.Suspense fallback={null}>
              <ConfirmationBanner isEn={isEn} />
            </React.Suspense>

            <Tabs defaultValue="login" className="space-y-5">
              <TabsList className="grid w-full grid-cols-2 rounded-xl bg-slate-200/70 p-1 dark:bg-white/8">
                <TabsTrigger value="login" className="rounded-lg font-semibold">
                  {isEn ? "Sign in" : "Connexion"}
                </TabsTrigger>
                <TabsTrigger value="signup" className="rounded-lg font-semibold">
                  {isEn ? "Sign up" : "Inscription"}
                </TabsTrigger>
              </TabsList>

              {/* Onglet Connexion */}
              <TabsContent value="login" className="space-y-4">
                {!showForgot ? (
                  <form action={signInFormAction} className="space-y-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="login-email">E-mail</Label>
                      <Input
                        id="login-email"
                        name="email"
                        type="email"
                        required
                        placeholder="nom@exemple.com"
                        className="h-10 rounded-xl bg-white/80 dark:bg-slate-950/60"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <Label htmlFor="login-password">
                          {isEn ? "Password" : "Mot de passe"}
                        </Label>
                        <button
                          type="button"
                          onClick={() => setShowForgot(true)}
                          className="text-xs font-medium text-[#0066CC] hover:underline dark:text-sky-400"
                        >
                          {isEn
                            ? "Forgot password?"
                            : "Mot de passe oublié ?"}
                        </button>
                      </div>
                      <div className="relative">
                        <Input
                          id="login-password"
                          name="password"
                          type={showLoginPwd ? "text" : "password"}
                          required
                          placeholder="••••••••"
                          className="h-10 rounded-xl bg-white/80 pr-10 dark:bg-slate-950/60"
                        />
                        <button
                          type="button"
                          onClick={() => setShowLoginPwd((v) => !v)}
                          aria-label={
                            showLoginPwd
                              ? isEn
                                ? "Hide password"
                                : "Masquer le mot de passe"
                              : isEn
                                ? "Show password"
                                : "Afficher le mot de passe"
                          }
                          className="absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground hover:text-foreground"
                        >
                          {showLoginPwd ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {signInState.error && (
                      <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs font-medium text-red-700 dark:text-red-300">
                        {signInState.error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={signInPending}
                      className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#0066CC] px-5 text-sm font-semibold text-white shadow-lg shadow-[#0066CC]/30 transition-colors hover:bg-[#0052A3] disabled:opacity-60"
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
                ) : (
                  <form action={resetFormAction} className="space-y-4">
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-foreground">
                        {isEn
                          ? "Reset your password"
                          : "Réinitialiser mon mot de passe"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {isEn
                          ? "Enter your email address to receive a password reset link."
                          : "Saisissez votre adresse e-mail pour recevoir un lien de réinitialisation."}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="reset-email">E-mail</Label>
                      <Input
                        id="reset-email"
                        name="email"
                        type="email"
                        required
                        placeholder="nom@exemple.com"
                        className="h-10 rounded-xl bg-white/80 dark:bg-slate-950/60"
                      />
                    </div>

                    {resetState.error && (
                      <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs font-medium text-red-700 dark:text-red-300">
                        {resetState.error}
                      </p>
                    )}

                    {resetState.message && (
                      <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                        {resetState.message}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={resetPending}
                      className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#0066CC] px-5 text-sm font-semibold text-white shadow-lg shadow-[#0066CC]/30 transition-colors hover:bg-[#0052A3] disabled:opacity-60"
                    >
                      {resetPending
                        ? isEn
                          ? "Sending..."
                          : "Envoi..."
                        : isEn
                          ? "Send reset link"
                          : "Envoyer le lien"}
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowForgot(false)}
                      className="w-full text-center text-xs font-medium text-muted-foreground hover:text-foreground"
                    >
                      {isEn
                        ? "← Back to sign in"
                        : "← Retour à la connexion"}
                    </button>
                  </form>
                )}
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
                            ? "border-[#0066CC] bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/30"
                            : "border-slate-200 bg-white/70 text-foreground hover:bg-[#0066CC]/8 dark:border-white/10 dark:bg-white/5"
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
                            ? "border-[#C8102E] bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/30"
                            : "border-slate-200 bg-white/70 text-foreground hover:bg-[#C8102E]/8 dark:border-white/10 dark:bg-white/5"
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
                        className="h-10 rounded-xl bg-white/80 dark:bg-slate-950/60"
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
                        className="h-10 rounded-xl bg-white/80 dark:bg-slate-950/60"
                      />
                    </div>
                  </div>

                  {role === "recruiter" && (
                    <div className="space-y-3 rounded-2xl border border-[#C8102E]/20 bg-[#C8102E]/6 p-4 backdrop-blur-sm">
                      <div className="space-y-1">
                        <p className="flex items-center gap-2 text-sm font-bold text-foreground">
                          <ShieldCheck className="h-4 w-4 text-[#C8102E]" />
                          {isEn
                            ? "Organization verification"
                            : "Vérification de votre organisation"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {isEn
                            ? "Recruiter accounts are reviewed by BADOC before publishing job offers."
                            : "Les comptes recruteurs sont validés par l'équipe BADOC avant de pouvoir publier des annonces."}
                        </p>
                      </div>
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
                          className="h-10 rounded-xl bg-white/85 dark:bg-slate-950/70"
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
                          className="h-10 rounded-xl bg-white/85 dark:bg-slate-950/70"
                        />
                      </div>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <Label htmlFor="signup-email">E-mail</Label>
                    <Input
                      id="signup-email"
                      name="email"
                      type="email"
                      required
                      placeholder="nom@exemple.com"
                      className="h-10 rounded-xl bg-white/80 dark:bg-slate-950/60"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="signup-password">
                      {isEn
                        ? "Password (min. 6 chars)"
                        : "Mot de passe (6 car. min.)"}
                    </Label>
                    <div className="relative">
                      <Input
                        id="signup-password"
                        name="password"
                        type={showSignupPwd ? "text" : "password"}
                        minLength={6}
                        required
                        placeholder="••••••••"
                        className="h-10 rounded-xl bg-white/80 pr-10 dark:bg-slate-950/60"
                      />
                      <button
                        type="button"
                        onClick={() => setShowSignupPwd((v) => !v)}
                        aria-label={
                          showSignupPwd
                            ? isEn
                              ? "Hide password"
                              : "Masquer le mot de passe"
                            : isEn
                              ? "Show password"
                              : "Afficher le mot de passe"
                        }
                        className="absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground hover:text-foreground"
                      >
                        {showSignupPwd ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="signup-confirm-password">
                      {isEn
                        ? "Confirm password"
                        : "Confirmer le mot de passe"}
                    </Label>
                    <div className="relative">
                      <Input
                        id="signup-confirm-password"
                        name="confirmPassword"
                        type={showSignupConfirm ? "text" : "password"}
                        minLength={6}
                        required
                        placeholder="••••••••"
                        className="h-10 rounded-xl bg-white/80 pr-10 dark:bg-slate-950/60"
                      />
                      <button
                        type="button"
                        onClick={() => setShowSignupConfirm((v) => !v)}
                        aria-label={
                          showSignupConfirm
                            ? isEn
                              ? "Hide confirmation"
                              : "Masquer la confirmation"
                            : isEn
                              ? "Show confirmation"
                              : "Afficher la confirmation"
                        }
                        className="absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground hover:text-foreground"
                      >
                        {showSignupConfirm ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Bloc de consentements obligatoires */}
                  <div className="space-y-3 rounded-2xl border border-slate-200/70 bg-slate-100/70 p-4 dark:border-white/10 dark:bg-white/5">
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
                    className={`inline-flex h-11 w-full items-center justify-center rounded-xl px-5 text-sm font-semibold text-white shadow-lg transition-colors disabled:opacity-60 ${
                      role === "recruiter"
                        ? "bg-[#C8102E] shadow-[#C8102E]/30 hover:bg-red-700"
                        : "bg-[#0066CC] shadow-[#0066CC]/30 hover:bg-[#0052A3]"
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
          </div>
        </div>
      </section>
    </main>
  );
}
