export default function StructuredData() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Tina Brenkus",
    url: "https://teendream.me",
    jobTitle: "Senior Writer",
    description:
      "Senior writer for brand and B2B content. Brand voice, thought leadership, long-form, email, and campaigns for real estate, trade, and consumer companies.",
    sameAs: [
      "https://linkedin.com/in/tinabrenkus",
    ],
    knowsAbout: [
      "Copywriting",
      "Brand Strategy",
      "Content Marketing",
      "B2B Content",
      "Thought Leadership",
      "Real Estate",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "TeenDream",
    url: "https://teendream.me",
    description:
      "Portfolio of Tina Brenkus — Senior Writer",
    author: {
      "@type": "Person",
      name: "Tina Brenkus",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
