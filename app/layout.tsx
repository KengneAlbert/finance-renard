import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/data";

// Polices téléchargées au build puis servies par le site lui-même (aucun appel à Google côté visiteur).
const serif = Fraunces({
  subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz", "SOFT"],
  variable: "--font-serif", display: "swap",
});
const sans = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

const title = "Comment Bien Gérer son Argent — le livre du Renard";
const description =
  "66 chapitres en 8 parties pour comprendre l'argent, budgéter, épargner, investir, développer tes revenus et protéger ton patrimoine. Exemples en FCFA, vidéos offertes, par Le Renard.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title, description,
  openGraph: { title, description, type: "book", locale: "fr_FR", images: ["/book/cover.jpg"] },
  twitter: { card: "summary_large_image", title, description, images: ["/book/cover.jpg"] },
};
export const viewport: Viewport = { themeColor: "#0A0F1A", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Book",
    name: "Comment Bien Gérer son Argent",
    alternativeHeadline: "Les principes essentiels pour économiser, investir, développer et protéger son patrimoine",
    author: { "@type": "Person", name: "Le Renard" }, inLanguage: "fr", bookFormat: "https://schema.org/EBook",
    image: `${SITE_URL}/book/cover.jpg`,
  };
  return (
    <html lang="fr" suppressHydrationWarning className={`${serif.variable} ${sans.variable}`}>
      <body>
        {/* Active les animations seulement si JavaScript tourne : sans JS, tout le contenu reste visible. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.setAttribute('data-js','')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
