"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, Menu, User, X } from "lucide-react";
import { signOutAction } from "@/app/connexion/actions";
import { useLanguage } from "@/components/language-provider";
import { LanguageToggle } from "@/components/language-toggle";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button, buttonVariants } from "@/components/ui/button";

type NavbarClientProps = {
  userName: string | null;
  userRole: "talent" | "recruiter" | "admin" | null;
};

export function NavbarClient({ userName, userRole }: NavbarClientProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = React.useState(false);

  const { lang, t } = useLanguage();
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    const id = window.requestAnimationFrame(() => setHydrated(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const currentLang = hydrated ? lang : "fr";
  const currentT = hydrated ? t : undefined;

  const navLinks = [
    { href: "/", label: currentLang === "en" ? "Home" : "Accueil" },
    {
      href: "/comment-ca-marche",
      label: currentT ? currentT.nav.howItWorks : "Comment ça marche",
    },
    { href: "/talents", label: currentT ? currentT.nav.talents : "Talents" },
    {
      href: "/recruteurs",
      label: currentT ? currentT.nav.recruiters : "Recruteurs",
    },
    { href: "/offres", label: currentLang === "en" ? "Jobs" : "Offres" },
    { href: "/a-propos", label: currentLang === "en" ? "About" : "À propos" },
  ];

  const myCvLabel = currentT ? currentT.nav.myCv : "Mon CV";
  const loginLabel = currentT ? currentT.nav.login : "Connexion";
  const logoutLabel = currentT ? currentT.nav.logout : "Déconnexion";

  const memberHref =
    userRole === "admin"
      ? "/admin"
      : userRole === "recruiter"
        ? "/espace-recruteur"
        : "/mon-cv";

  const memberLabel =
    userRole === "admin"
      ? "Admin"
      : userRole === "recruiter"
        ? currentLang === "en"
          ? "Recruiter"
          : "Recruteur"
        : myCvLabel;

  return (
    <header className="sticky top-0 z-50 border-b bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Logo clair / sombre automatique */}
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src="/badoc-logo-dark.png"
            alt="BADOC - La synergie des compétences"
            width={180}
            height={58}
            className="block h-10 w-auto object-contain dark:hidden"
            priority
          />
          <Image
            src="/badoc-logo-light.png"
            alt="BADOC - La synergie des compétences"
            width={180}
            height={58}
            className="hidden h-10 w-auto object-contain dark:block"
            priority
          />
        </Link>

        {/* Liens centraux (bureau) */}
        <nav className="hidden items-center gap-1 xl:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#0066CC]/10 text-[#0066CC]"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions à droite (bureau) */}
        <div className="hidden shrink-0 items-center gap-2.5 xl:flex">
          <ThemeToggle />
          <LanguageToggle />

          <div className="mx-0.5 h-5 w-px bg-border" aria-hidden />

          {userName ? (
            <div className="flex items-center gap-2">
              <Link
                href={memberHref}
                className={buttonVariants({
                  variant: "outline",
                  size: "sm",
                  className: "whitespace-nowrap gap-1.5",
                })}
              >
                <User className="h-3.5 w-3.5 text-[#0066CC]" />
                {memberLabel}
                <span className="max-w-[90px] truncate text-muted-foreground">
                  · {userName}
                </span>
              </Link>

              <form action={signOutAction}>
                <Button
                  type="submit"
                  variant="ghost"
                  size="sm"
                  title={logoutLabel}
                  aria-label={logoutLabel}
                  className="text-muted-foreground hover:text-[#C8102E]"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </form>
            </div>
          ) : (
            <Link
              href="/connexion"
              className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-lg bg-[#0066CC] px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0052A3]"
            >
              {loginLabel}
            </Link>
          )}
        </div>

        {/* Bouton menu mobile / tablette */}
        <div className="flex items-center gap-2 xl:hidden">
          <ThemeToggle />
          <LanguageToggle />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            aria-label="Menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Menu déroulant mobile */}
      {menuOpen && (
        <div className="border-t bg-background px-4 py-4 xl:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-md px-3 py-2 text-sm font-medium ${
                    isActive
                      ? "bg-[#0066CC]/10 text-[#0066CC]"
                      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2 border-t pt-4">
            {userName ? (
              <>
                <Link
                  href={memberHref}
                  onClick={() => setMenuOpen(false)}
                  className={buttonVariants({
                    variant: "outline",
                    className: "w-full justify-center gap-2",
                  })}
                >
                  <User className="h-4 w-4 text-[#0066CC]" />
                  {memberLabel} ({userName})
                </Link>
                <form action={signOutAction}>
                  <Button
                    type="submit"
                    variant="ghost"
                    className="w-full text-[#C8102E]"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    {logoutLabel}
                  </Button>
                </form>
              </>
            ) : (
              <Link
                href="/connexion"
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-[#0066CC] px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0052A3]"
              >
                {loginLabel}
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
