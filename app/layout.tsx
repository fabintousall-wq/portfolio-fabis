import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { CurseurFleur } from "@/components/public/curseur-fleur";
import { MouvementGlobal } from "@/components/public/mouvement-global";
import { SCRIPT_OUVERTURE } from "@/lib/ouverture";

// Polices officielles FABIS, limitées aux graisses validées (REGLES_DESIGN.md, section 3)
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["600", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FABIS",
  description: "Portfolio de Fatou Bintou Sall",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${bricolage.variable} ${dmSans.variable} h-full antialiased`}
      // Le script d'ouverture peut ajouter data-ouverture avant React
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        {/*
          Exécuté avant l'affichage : décide si l'animation d'ouverture est
          jouée (accueil, première fois dans la visite, sans « réduire les
          animations »). Voir lib/ouverture.ts.
        */}
        <Script
          id="fabis-ouverture"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: SCRIPT_OUVERTURE }}
        />
        {/* Défilement adouci et ScrollTrigger, une seule fois pour tout le site */}
        <MouvementGlobal />
        {children}
        {/* Curseur fleur : souris uniquement, sans « réduire les animations » */}
        <CurseurFleur />
      </body>
    </html>
  );
}
