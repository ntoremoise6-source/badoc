import type { Metadata } from "next";
import { Geist_Mono, Montserrat } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { Suspense } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { LanguageProvider } from "@/components/language-provider";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://badoc-jehz.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "BADOC — La synergie des compétences",
    template: "%s | BADOC",
  },
  description:
    "Plateforme RH et réseau international connectant les talents de la diaspora congolaise aux entreprises, ONG et institutions.",
  keywords: [
    "BADOC",
    "diaspora congolaise",
    "talents",
    "recrutement",
    "offres d'emploi",
    "ESCO",
    "RDC",
    "mobilité internationale",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    url: siteUrl,
    siteName: "BADOC",
    title: "BADOC — La synergie des compétences",
    description:
      "Connecter les compétences vérifiées de la diaspora congolaise aux entreprises, ONG et institutions.",
    images: [
      {
        url: "/hero-badoc.jpeg",
        width: 1200,
        height: 900,
        alt: "BADOC — La synergie des compétences",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BADOC — La synergie des compétences",
    description:
      "Plateforme RH connectant les talents de la diaspora congolaise aux organisations qui recrutent.",
    images: ["/hero-badoc.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={cn(
        "h-full",
        "antialiased",
        "font-sans",
        montserrat.variable,
        geistMono.variable
      )}
    >
      <body className="flex min-h-screen flex-col font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <Suspense fallback={null}>
              <Navbar />
            </Suspense>
            {children}
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
