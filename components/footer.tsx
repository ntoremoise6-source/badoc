"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";

export function Footer() {
  const { lang, t } = useLanguage();
  const isEn = lang === "en";

  return (
    <footer className="border-t bg-muted/20">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Marque */}
          <div className="space-y-3">
            <Link href="/" className="flex items-center">
              <Image
                src="/badoc-logo-dark.png"
                alt="BADOC - La synergie des compétences"
                width={220}
                height={71}
                className="block h-14 w-auto object-contain dark:hidden"
                priority
              />
              <Image
                src="/badoc-logo-light.png"
                alt="BADOC - La synergie des compétences"
                width={220}
                height={71}
                className="hidden h-14 w-auto object-contain dark:block"
                priority
              />
            </Link>
            <p className="text-sm text-muted-foreground">{t.footer.tagline}</p>
          </div>

          {/* Plateforme */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">
              {isEn ? "Platform" : "Plateforme"}
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/comment-ca-marche"
                  className="hover:text-foreground"
                >
                  {t.nav.howItWorks}
                </Link>
              </li>
              <li>
                <Link href="/talents" className="hover:text-foreground">
                  {t.nav.talents}
                </Link>
              </li>
              <li>
                <Link href="/recruteurs" className="hover:text-foreground">
                  {t.nav.recruiters}
                </Link>
              </li>
              <li>
                <Link href="/offres" className="hover:text-foreground">
                  {isEn ? "Jobs" : "Offres"}
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="hover:text-foreground">
                  {isEn ? "About" : "À propos"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Informations */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">
              {isEn ? "Legal" : "Informations"}
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/cgu" className="hover:text-foreground">
                  {isEn ? "Terms of Use" : "Conditions d'utilisation (CGU)"}
                </Link>
              </li>
              <li>
                <Link
                  href="/confidentialite"
                  className="hover:text-foreground"
                >
                  {isEn ? "Privacy Policy" : "Politique de confidentialité"}
                </Link>
              </li>
              <li>
                <Link href="/connexion" className="hover:text-foreground">
                  {t.nav.login}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Contact</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>21 rue du Simplon, 75018 Paris, France</li>
              <li>+32 466 375 538</li>
              <li>contact@badocdiaspora.org</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 BADOC. {t.footer.rights}</p>
          <p>
            {isEn
              ? "Powered by Next.js & Supabase"
              : "Propulsé par Next.js & Supabase"}
          </p>
        </div>
      </div>
    </footer>
  );
}
