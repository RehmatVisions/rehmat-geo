import "./globals.css";
import "./hero-background.css";
import "./interaction-polish.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import DeferredChatbot from "@/components/DeferredChatbot";

const SITE_URL = "https://vezelai.online";
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "VezelAI",
      url: SITE_URL,
      description: "An independent agency founded by Rehmat Ali and Quinn, focused on ChatGPT Ads campaign services and ChatGPT Business Hub setup support.",
      founder: [
        {"@type":"Person","name":"Rehmat Ali"},
        {"@type":"Person","name":"Quinn"}
      ],
      knowsAbout: ["ChatGPT Ads", "OpenAI Ads", "ChatGPT Business Hub", "Business Agents", "Advertising campaign strategy", "Business profile setup"],
      address: {"@type":"PostalAddress","addressLocality":"Lahore","addressCountry":"PK"},
      sameAs: ["https://www.fiverr.com/s/lr33KBb","https://www.fiverr.com/s/Dm5WZma","https://www.fiverr.com/s/lr33KWb"]
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "VezelAI",
      publisher: {"@id": `${SITE_URL}/#organization`},
      inLanguage: "en"
    }
  ]
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {default:"VezelAI | ChatGPT Ads & Business Hub Specialists",template:"%s | VezelAI"},
  description:"VezelAI is an independent agency founded by Rehmat Ali and Quinn. We help businesses with ChatGPT Ads campaign strategy and ChatGPT Business Hub profile setup.",
  keywords:["VezelAI","ChatGPT Ads","OpenAI Ads campaign setup","ChatGPT Business Hub setup","Business Hub claiming","ChatGPT Business Agent"],
  alternates:{canonical:SITE_URL},
  other: {"google-site-verification":"O8ep_k2HdbdWHR0ORg5Wq5IwwjT8SRD47aEED3CERao"},
  openGraph:{type:"website",siteName:"VezelAI",title:"VezelAI | ChatGPT Ads & Business Hub Specialists",description:"ChatGPT Ads campaign strategy and ChatGPT Business Hub setup support from VezelAI founders Rehmat Ali and Quinn.",url:SITE_URL,images:[{url:"/assets/hero.webp",width:1672,height:941,alt:"VezelAI — ChatGPT Ads and Business Hub specialists"}]},
  twitter:{card:"summary_large_image",title:"VezelAI | ChatGPT Ads & Business Hub Specialists",description:"ChatGPT Ads campaign strategy and ChatGPT Business Hub setup support from VezelAI.",images:["/assets/hero.webp"]},
  icons:{icon:[{url:"/icon.svg",type:"image/svg+xml"}]}
};

export default function RootLayout({children}){
  return <html lang="en"><head>
    <link rel="preconnect" href="https://fonts.googleapis.com"/>
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
    <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Manrope:wght@400;500;600;700;800&display=swap"/>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800&family=Manrope:wght@400;500;600;700;800&display=swap"/>
    <meta name="viewport" content="width=device-width, initial-scale=1"/>
    <meta httpEquiv="x-dns-prefetch-control" content="on"/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g,"\\u003c")}}/>
  </head><body><SiteHeader/><main>{children}</main><SiteFooter/><DeferredChatbot/></body></html>;
}