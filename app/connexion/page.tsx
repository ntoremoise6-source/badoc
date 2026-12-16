"use client";

import { useActionState } from "react";
import { signInAction, signUpAction, type AuthState } from "./actions";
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
  const [loginState, loginAction, isLoggingIn] = useActionState(
    signInAction,
    initialState
  );
  const [signupState, signupAction, isSigningUp] = useActionState(
    signUpAction,
    initialState
  );

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6">
      <Card className="w-full max-w-md border-border/80 shadow-sm">
        <CardHeader>
          <CardTitle className="text-xl">Votre espace talent</CardTitle>
          <CardDescription>
            Connectez-vous ou créez votre compte pour gérer votre CV.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Connexion</TabsTrigger>
              <TabsTrigger value="signup">Créer un compte</TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="mt-4">
              <form action={loginAction} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="login-email">Adresse email</Label>
                  <Input id="login-email" name="email" type="email" required />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="login-password">Mot de passe</Label>
                  <Input
                    id="login-password"
                    name="password"
                    type="password"
                    required
                  />
                </div>
                {loginState.error && (
                  <p className="text-sm text-destructive">{loginState.error}</p>
                )}
                <Button type="submit" disabled={isLoggingIn} className="w-full">
                  {isLoggingIn ? "Connexion..." : "Se connecter"}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="signup" className="mt-4">
              <form action={signupAction} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="firstName">Prénom</Label>
                    <Input id="firstName" name="firstName" required />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="lastName">Nom</Label>
                    <Input id="lastName" name="lastName" required />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="signup-email">Adresse email</Label>
                  <Input id="signup-email" name="email" type="email" required />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="signup-password">Mot de passe</Label>
                  <Input
                    id="signup-password"
                    name="password"
                    type="password"
                    minLength={6}
                    required
                  />
                </div>
                {signupState.error && (
                  <p className="text-sm text-destructive">
                    {signupState.error}
                  </p>
                )}
                {signupState.message && (
                  <p className="text-sm text-emerald-600 dark:text-emerald-400">
                    {signupState.message}
                  </p>
                )}
                <Button type="submit" disabled={isSigningUp} className="w-full">
                  {isSigningUp ? "Création..." : "Créer mon compte"}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </main>
  );
}
