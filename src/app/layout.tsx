import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/sites/allora/Navbar";
import { Footer } from "@/components/sites/allora/Footer";
import { THEME_SCRIPT } from "@/components/sites/allora/ThemeToggle";
import { AudioExperience, INTRO_SCRIPT } from "@/components/sites/allora/AudioExperience";
import { EsgBackdrop } from "@/components/sites/allora/EsgBackdrop";
import { WhatsAppButton } from "@/components/sites/allora/WhatsAppButton";
import { SiteRuntime } from "@/components/sites/isacademy/runtime/SiteRuntime";

export const metadata: Metadata = {
  // On Render, RENDER_EXTERNAL_URL is the public address (used for social preview images).
  metadataBase: new URL(process.env.RENDER_EXTERNAL_URL ?? "http://localhost:3000"),
  title: {
    default: "ALLORA — Sustentabilidade na prática",
    template: "%s | ALLORA",
  },
  description:
    "A ALLORA é uma empresa angolana especializada em sustentabilidade corporativa, consultoria ESG, gestão de carbono e inovação empresarial.",
  icons: {
    icon: "/sites/allora/favicon-32.png",
    apple: "/sites/allora/favicon-256.png",
  },
  openGraph: {
    siteName: "ALLORA",
    locale: "pt_AO",
    images: ["/sites/allora/marca-allora.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt" className="w-mod-js w-mod-ix" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </head>
      <body>
        <EsgBackdrop />
        <div className="page-wrapper">
          <Navbar />
          {children}
          <Footer />
        </div>
        <WhatsAppButton />
        <AudioExperience />
        <SiteRuntime />
      </body>
    </html>
  );
}
