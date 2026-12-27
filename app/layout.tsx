import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { RSession } from "@/components/r-session";
import { courseTitle } from "@/lib/course";

export const metadata: Metadata = {
  title: { default: courseTitle, template: `%s · ${courseTitle}` },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>
    <RSession />
    <Navigation />
    <div className="page-shell">
      <main id="contenu" className="page-content">{children}</main>
    </div>
  </body></html>;
}
