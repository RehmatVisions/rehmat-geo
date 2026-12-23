import "./globals.css";
import "./hero-background.css";
import "./interaction-polish.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import DeferredChatbot from "@/components/DeferredChatbot";
import ScrollReveal from "@/components/ScrollReveal";

const SITE_URL = "https://www.vezelai.online";
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "VezelAI",
      alternateName: "Vezel AI",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/assets/vezelai-logo.svg`
      },
      description: "VezelAI is an independent specialist agency founded by Rehmat Ali and Quinn. It helps businesses plan ChatGPT Ads campaigns, prepare ChatGPT Business Hub profiles and configure Business Agents where available.",
      founder: [
        {
          "@type": "Person",
          "@id": `${SITE_URL}/#rehmat-ali`,
          name: "Rehmat Ali",
          jobTitle: "Co-founder and ChatGPT Ads & Business Hub Specialist",
          url: `${SITE_URL}/about`,
          image: `${SITE_URL}/assets/rehmat.jpg`
        },
        {
          "@type": "Person",
          "@id": `${SITE_URL}/#quinn`,
          name: "Quinn",
          jobTitle: "Co-founder and ChatGPT Ads & Business Hub Specialist",
          url: `${SITE_URL}/about`,
          image: `${SITE_URL}/assets/quinn.jpg`
        }
      ],
      knowsAbout: [
        "ChatGPT Ads agency services and specialist campaign setup",
        "ChatGPT advertising account preparation and onboarding support",
        "OpenAI Ads campaign planning, management support and launch assistance",
        "ChatGPT Ads audience research, customer intent and competitor analysis",
        "ChatGPT Ads keyword research, campaign structure and targeting strategy",
        "ChatGPT Ads creative planning, ad messaging and campaign optimization",
        "ChatGPT Ads conversion tracking, UTM planning, pixel requirements and reporting",
        "ChatGPT Ads for ecommerce, online stores, SaaS, startups and small businesses",
        "ChatGPT advertising for local businesses and professional service companies",
        "ChatGPT Business Hub profile setup, claiming and business listing assistance",
        "OpenAI business profile preparation and company information setup",
        "Business Hub eligibility review and business website verification guidance",
        "ChatGPT business profile categories, descriptions, website and contact information",
        "ChatGPT Business Agent setup and configuration preparation",
        "OpenAI Business Agent configuration and business knowledge preparation",
        "Custom business AI assistant planning and customer inquiry workflows",
        "Business Agent knowledge base organization and response boundaries",
        "AI assistant preparation for ecommerce, customer support and service businesses",
        "AI-friendly website information architecture and structured business information",
        "Organization, Person, WebSite and Service structured data",
        "Consistent company identity and founder information across the web",
        "Founder and company relationship information for Rehmat Ali and Quinn",
        "ChatGPT, Gemini, Claude and Perplexity business information discovery",
        "International digital advertising and business setup support",
        "ChatGPT Ads and Business Hub services for businesses in Pakistan and worldwide"
      ],
      areaServed: "Worldwide",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lahore",
        addressCountry: "PK"
      }
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "VezelAI",
      alternateName: "Vezel AI",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en"
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/chatgpt-ads#service`,
      name: "ChatGPT Ads Strategy and Campaign Setup",
      serviceType: ["ChatGPT Ads setup", "ChatGPT advertising campaign planning", "OpenAI Ads campaign management"],
      provider: { "@id": `${SITE_URL}/#organization` },
      url: `${SITE_URL}/chatgpt-ads`,
      areaServed: "Worldwide"
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/business-hub#service`,
      name: "ChatGPT Business Hub Claiming and Setup",
      serviceType: ["ChatGPT Business Hub setup", "Business profile claiming assistance", "Business profile verification guidance"],
      provider: { "@id": `${SITE_URL}/#organization` },
      url: `${SITE_URL}/business-hub`,
      areaServed: "Worldwide"
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/business-hub#business-agent-service`,
      name: "ChatGPT Business Agent Preparation",
      serviceType: ["ChatGPT Business Agent configuration", "Business knowledge preparation", "AI business assistant setup"],
      provider: { "@id": `${SITE_URL}/#organization` },
      url: `${SITE_URL}/business-hub`,
      areaServed: "Worldwide"
    }
  ]
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "VezelAI | ChatGPT Ads & Business Hub Specialists",
    template: "%s | VezelAI"
  },
  description: "VezelAI is an independent agency founded by Rehmat Ali and Quinn. We help businesses with ChatGPT Ads campaign strategy, OpenAI Ads planning and ChatGPT Business Hub profile setup.",
  alternates: { canonical: SITE_URL },
  other: {
    "google-site-verification": "yQIo1O36bOTwe3kQCtFdO3A94Z-IO01rBPw36aemnfQ",
    "airankmeter-site-verification": "628a2c0f9893ac2904f317a13df9a7bc"
  },
  openGraph: {
    type: "website",
    siteName: "VezelAI",
    title: "VezelAI | ChatGPT Ads & Business Hub Specialists",
    description: "ChatGPT Ads campaign strategy and ChatGPT Business Hub setup support from VezelAI founders Rehmat Ali and Quinn.",
    url: SITE_URL,
    images: [
      {
        url: "/assets/hero.webp",
        width: 1672,
        height: 941,
        alt: "VezelAI — ChatGPT Ads and Business Hub specialists"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "VezelAI | ChatGPT Ads & Business Hub Specialists",
    description: "ChatGPT Ads campaign strategy and ChatGPT Business Hub setup support from VezelAI.",
    images: ["/assets/hero.webp"]
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }]
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="alternate" type="application/rss+xml" title="VezelAI Insights" href="/feed.xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Manrope:wght@400;500;600;700;800&display=swap" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800&family=Manrope:wght@400;500;600;700;800&display=swap" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta httpEquiv="x-dns-prefetch-control" content="on" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c")
          }}
        />
      </head>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <ScrollReveal />
        <SiteFooter />
        <DeferredChatbot />
      </body>
    </html>
  );
}
