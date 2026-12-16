"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { signOutAction } from "@/app/connexion/actions";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button, buttonVariants } from "@/components/ui/button";
import Image from "next/image";
import { LanguageToggle } from "@/components/language-toggle";
import { useLanguage } from "@/components/language-provider";

type NavbarClientProps = {
  userName: string | null;
};

export function NavbarClient({ userName }: NavbarClientProps) {
   const { lang, t } = useLanguage();
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    const id = window.requestAnimationFrame(() => setHydrated(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const currentLang = hydrated ? lang : "fr";
  const currentT = hydrated ? t : undefined;

  const navLinks = [
    { href: "/offres", label: currentLang === "en" ? "Jobs" : "Offres" },
    { href: "/", label: currentLang === "en" ? "Home" : "Accueil" },
    { href: "/talents", label: currentT ? currentT.nav.talents : "Talents" },
    {
      href: "/recruteurs",
      label: currentT ? currentT.nav.recruiters : "Recruteurs",
    },
    {
      href: "/comment-ca-marche",
      label: currentT ? currentT.nav.howItWorks : "Comment ça marche",
    },
  ];


  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
       <Link href="/" className="flex items-center">
  <Image
    src="/BADOC-LOGO-1.png"
    alt="BADOC - La synergie des compétences"
    width={240}
height={80}
    className="h-16 w-auto object-contain"
    priority
  />
</Link>

        {/* Liens Desktop */}
                {/* Liens Desktop */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors ${
                  isActive
                    ? "font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions Desktop */}
        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle /> <LanguageToggle />
          {userName ? (
            <>
              <Link
                href="/mon-cv"
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                Mon CV ({userName})
              </Link>
              <form action={signOutAction}>
                <Button type="submit" variant="ghost" size="sm">
                  Déconnexion
                </Button>
              </form>
            </>
          ) : (
            <>
              <Link
                href="/connexion"
                className={buttonVariants({ variant: "ghost", size: "sm" })}
              >
                Connexion
              </Link>
              <Link
                href="/connexion"
                className={buttonVariants({ size: "sm" })}
              >
                Créer mon CV
              </Link>
            </>
          )}
        </div>

        {/* Bouton Menu Mobile */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-muted md:hidden"
          aria-label="Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Menu Mobile Déroulant */}
      {mobileOpen && (
        <div className="space-y-4 border-t bg-background px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3 border-t pt-4">
            <ThemeToggle />
            {userName ? (
              <div className="flex gap-2">
                <Link
                  href="/mon-cv"
                  onClick={() => setMobileOpen(false)}
                  className={buttonVariants({
                    variant: "outline",
                    size: "sm",
                    className: "flex-1",
                  })}
                >
                  Mon CV
                </Link>
                <form action={signOutAction} className="flex-1">
                  <Button
                    type="submit"
                    variant="ghost"
                    size="sm"
                    className="w-full"
                  >
                    Déconnexion
                  </Button>
                </form>
              </div>
            ) : (
              <div className="flex gap-2">
                <Link
                  href="/connexion"
                  onClick={() => setMobileOpen(false)}
                  className={buttonVariants({
                    variant: "outline",
                    size: "sm",
                    className: "flex-1",
                  })}
                >
                  Connexion
                </Link>
                <Link
                  href="/connexion"
                  onClick={() => setMobileOpen(false)}
                  className={buttonVariants({
                    size: "sm",
                    className: "flex-1",
                  })}
                >
                  Créer mon CV
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
