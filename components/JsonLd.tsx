import { faqs, interests, projects, services, site, stack } from "@/lib/site";

const id = (hash: string) => `${site.url}/#${hash}`;

export function buildJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": id("person"),
        name: site.name,
        alternateName: ["Pyrexx", "Clifford Bulya", "Sesugh Bulya"],
        givenName: "Clifford",
        familyName: "Bulya",
        url: `${site.url}/`,
        image: `${site.url}/opengraph-image`,
        email: `mailto:${site.email}`,
        telephone: site.phone,
        jobTitle: "Forward Deployed Engineer | AI/ML & Full-Stack Software Engineer",
        description:
          "Forward Deployed Engineer and AI/ML full-stack engineer with 5+ years shipping production systems end-to-end: LLM agents, RAG, voice AI, multi-tenant SaaS, multilingual NLP and forecasting. Founder of PyrexxAI.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Abuja",
          addressCountry: "NG",
        },
        worksFor: { "@id": id("pyrexxai") },
        knowsAbout: [...interests, ...stack],
        knowsLanguage: "English",
        sameAs: [site.github, site.company, "https://github.com/PyrexxAI"],
        mainEntityOfPage: { "@id": id("webpage") },
      },
      {
        "@type": "Organization",
        "@id": id("pyrexxai"),
        name: "PyrexxAI",
        url: site.company,
        founder: { "@id": id("person") },
        description:
          "AI voice receptionist platform for medspas, dental clinics and therapy groups.",
        sameAs: ["https://github.com/PyrexxAI"],
      },
      {
        "@type": "WebSite",
        "@id": id("website"),
        url: `${site.url}/`,
        name: "Clifford Sesugh Bulya (Pyrexx) — Forward Deployed Engineer",
        inLanguage: "en",
        publisher: { "@id": id("person") },
      },
      {
        "@type": "ProfilePage",
        "@id": id("webpage"),
        url: `${site.url}/`,
        name: site.title,
        isPartOf: { "@id": id("website") },
        about: { "@id": id("person") },
        mainEntity: { "@id": id("person") },
        inLanguage: "en",
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${site.url}/opengraph-image`,
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": id("service"),
        name: "Pyrexx — Forward Deployed Engineering, AI and Software Development",
        url: `${site.url}/`,
        provider: { "@id": id("person") },
        areaServed: "Worldwide",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Abuja",
          addressCountry: "NG",
        },
        telephone: site.phone,
        email: site.email,
        serviceType: services.map((service) => service.title),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.description,
              provider: { "@id": id("person") },
            },
          })),
        },
      },
      {
        "@type": "ItemList",
        "@id": id("projects"),
        name: "Selected Projects",
        itemListElement: projects.map((project, position) => ({
          "@type": "ListItem",
          position: position + 1,
          item: {
            "@type": project.code ? "SoftwareSourceCode" : "SoftwareApplication",
            name: project.name,
            description: project.description,
            url: project.live ?? project.code,
            author: { "@id": id("person") },
            ...(project.code ? { codeRepository: project.code } : {}),
            ...(project.code ? { programmingLanguage: "TypeScript" } : {}),
            ...(project.live && !project.code ? { applicationCategory: "BusinessApplication", operatingSystem: "Web" } : {}),
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": id("faq"),
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };
}

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(buildJsonLd()).replace(/</g, "\\u003c"),
      }}
    />
  );
}
