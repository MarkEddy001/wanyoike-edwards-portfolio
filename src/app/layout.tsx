import type { Metadata, Viewport } from "next";
import "./globals.css";
import ClientBody from "./ClientBody";
import Script from "next/script";
import { ThemeProvider } from "@/components/theme";
import { FloatingControls } from "@/components/site/FloatingControls";
import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import siteUrl from "@/lib/site-url";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: "Wanyoike Mark Edwards — AI, Automation & ICT Systems",
  description:
    "Software engineer and ICT systems professional in Nairobi, Kenya. Full-stack apps, LLM-integrated tools, workflow automation, infrastructure and enterprise systems.",
  applicationName: "Wanyoike Mark Edwards Portfolio",
  keywords: ["Wanyoike Mark Edwards", "software engineering", "AI automation", "ICT systems", "Nairobi", "FastAPI", "React", "IT support"],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  twitter: { card: "summary_large_image", title: "Wanyoike Mark Edwards", description: "Software, AI automation and ICT systems." },
  openGraph: {
    title: "Wanyoike Mark Edwards",
    description:
      "AI and automation-focused software engineer with real enterprise-systems and infrastructure experience.",
    type: "website",
    url: siteUrl(),
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f4" },
    { media: "(prefers-color-scheme: dark)", color: "#14120b" },
  ],
};

const themeInit = `(function(){try{var t=localStorage.getItem('theme')||'dark';var d=t==='dark'||(t==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;if(d){r.classList.add('dark')}else{r.classList.remove('dark')}r.setAttribute('data-theme',t);}catch(e){document.documentElement.classList.add('dark')}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: theme init to avoid flash */}
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <link
          rel="preload"
          href="/fonts/CursorGothic-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/CursorDisplay-Medium.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <Script
          crossOrigin="anonymous"
          src="//unpkg.com/react-grab/dist/index.global.js"
        />
        <Script
          crossOrigin="anonymous"
          src="//unpkg.com/same-runtime/dist/index.global.js"
        />
      </head>
      <body suppressHydrationWarning className="antialiased">
        <ThemeProvider>
          <LanguageProvider>
            <ClientBody>{children}</ClientBody>
            <FloatingControls />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
