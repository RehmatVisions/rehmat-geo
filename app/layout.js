import "./globals.css";
import "./hero-background.css";
import "./interaction-polish.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScrollReveal from "@/components/ScrollReveal";

const SITE_URL = "https://geo-by-rehmat.vercel.app";
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Rehmat Ali",
      url: SITE_URL,
      jobTitle: "ChatGPT Ads and Business Hub Setup Specialist",
      description: "Independent ChatGPT Ads and OpenAI Business Hub setup specialist helping businesses with campaign strategy, audience research, ad copy planning, business listing research and profile preparation.",
      sameAs: ["https://www.fiverr.com/s/lr33KBb", "https://www.fiverr.com/s/lr33KWb"],
      knowsAbout: ["ChatGPT Ads", "AI advertising strategy", "Business Hub setup", "Campaign planning", "Audience research", "Generative Engine Optimization", "Answer Engine Optimization"],
      address: {"@type":"PostalAddress","addressLocality":"Lahore","addressCountry":"PK"}
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Rehmat GEO",
      publisher: {"@id": `${SITE_URL}/#person`},
      inLanguage: "en"
    }
  ]
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {default:"Rehmat GEO | ChatGPT Ads & Business Hub Setup",template:"%s | Rehmat GEO"},
  description:"Independent ChatGPT Ads and Business Hub setup specialist. Campaign strategy, ad copy, business eligibility checks, profile preparation and GEO/AEO support.",
  keywords:["ChatGPT Ads specialist","OpenAI Ads campaign setup","ChatGPT Business Hub setup","business claiming assistance","AI advertising strategy","GEO","AEO"],
  other: {"google-site-verification":"O8ep_k2HdbdWHR0ORg5Wq5IwwjT8SRD47aEED3CERao"},
  openGraph:{type:"website",siteName:"Rehmat GEO",title:"Rehmat GEO | ChatGPT Ads & Business Hub Setup",description:"Campaign planning, Business Hub setup guidance and AI discovery support for businesses.",url:SITE_URL,images:[{url:"/assets/hero.webp",width:1672,height:941,alt:"Rehmat Ali — ChatGPT Ads and Business Hub specialist"}]},
  twitter:{card:"summary_large_image",title:"Rehmat GEO | ChatGPT Ads & Business Hub Setup",description:"Campaign planning, Business Hub setup guidance and AI discovery support.",images:["/assets/hero.webp"]},
  icons:{icon:[{url:"/favicon.ico",sizes:"32x32",type:"image/x-icon"},{url:"/assets/icon-192.webp",sizes:"192x192",type:"image/webp"}],apple:[{url:"/apple-icon.webp",sizes:"180x180",type:"image/webp"}]}
};

export default function RootLayout({children}){
  return <html lang="en"><head>
    <link rel="preconnect" href="https://fonts.googleapis.com"/>
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Manrope:wght@400;500;600;700;800&display=swap"/>
    <meta name="viewport" content="width=device-width, initial-scale=1"/>
    <meta httpEquiv="x-dns-prefetch-control" content="on"/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g,"\\u003c")}}/>
  </head><body><SiteHeader/><main>{children}</main><ScrollReveal/><SiteFooter/></body></html>;
}