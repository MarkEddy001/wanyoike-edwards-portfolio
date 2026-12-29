import { profile } from "@/lib/data";
import siteUrl from "@/lib/site-url";

export function JsonLd({ locale }: { locale: string }) {
  const base = siteUrl();
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${base}/#person`,
        name: profile.name,
        url: `${base}/${locale}`,
        email: profile.email,
        jobTitle: profile.headline,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Nairobi",
          addressCountry: "KE",
        },
        sameAs: [profile.github, profile.linkedin],
        knowsAbout: [
          "Software engineering",
          "Artificial intelligence",
          "Workflow automation",
          "ICT systems",
          "Cybersecurity",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${base}/#website`,
        name: "Wanyoike Mark Edwards",
        url: `${base}/${locale}`,
        inLanguage: locale,
        publisher: { "@id": `${base}/#person` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD structured data
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
