import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";
import { CurseurFleur } from "@/components/public/curseur-fleur";
import { MouvementGlobal } from "@/components/public/mouvement-global";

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
    >
      <body className="min-h-full flex flex-col">
        {/* Défilement adouci et ScrollTrigger, une seule fois pour tout le site */}
        <MouvementGlobal />
        {children}
        {/* Curseur fleur : souris uniquement, sans « réduire les animations » */}
        <CurseurFleur />
      </body>
    </html>
  );
}
