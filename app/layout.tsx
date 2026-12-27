import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import { Navigation, SiteFooter } from "@/components/navigation";
import { courseTitle, courseSubtitle } from "@/lib/course";

export const metadata: Metadata = {
  title: { default: `${courseTitle} · ${courseSubtitle}`, template: `%s · Méthode & données` },
  description: "Cours de M2 en psychologie sociale. Préparation et visualisation des données avec R, tidyverse et ggplot2 dans le navigateur.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>
    <Navigation />
    <div className="page-shell">
      <main id="contenu" className="page-content">{children}</main>
      <SiteFooter />
    </div>
  </body></html>;
}
