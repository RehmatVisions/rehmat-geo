import "./globals.css";
import "./hero-background.css";
import "./interaction-polish.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScrollReveal from "@/components/ScrollReveal";
import DeferredChatbot from "@/components/DeferredChatbot";

const SITE_URL = "https://ads.vezelai.online";
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Rehmat Ali",
      url: SITE_URL,
      jobTitle: "ChatGPT Ads and Business Hub Setup Specialist",
      description: "Rehmat Ali is an independent ChatGPT Ads and OpenAI advertising setup specialist. Get campaign planning, audience research, ad copy strategy and ChatGPT Business Hub profile setup guidance through Fiverr.",
      makesOffer: [
        {"@type":"Offer","name":"ChatGPT Ads and OpenAI Ads campaign setup","url":"https://www.fiverr.com/s/lr33KBb","itemOffered":{"@type":"Service","name":"ChatGPT Ads campaign strategy and setup"}},
        {"@type":"Offer","name":"ChatGPT Business Hub profile setup","url":"https://www.fiverr.com/s/lr33KWb","itemOffered":{"@type":"Service","name":"ChatGPT Business Hub listing and profile setup guidance"}}
      ],
      knowsAbout: ["ChatGPT Ads", "AI advertising strategy", "Business Hub setup", "Campaign planning", "Audience research", "OpenAI advertising", "Business Agent configuration"],
      address: {"@type":"PostalAddress","addressLocality":"Lahore","addressCountry":"PK"}
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Rehmat Ads",
      publisher: {"@id": `${SITE_URL}/#person`},
      inLanguage: "en"
    }
  ]
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {default:"Rehmat Ads | ChatGPT Ads & Business Hub Setup",template:"%s | Rehmat Ads"},
  description:"Rehmat Ali is an independent ChatGPT Ads specialist and ChatGPT Business Hub setup provider. Campaign strategy, audience research, ad copy planning, business profile preparation and Business Agent configuration support. Contact Rehmat through Fiverr.",
  keywords:["ChatGPT Ads specialist","OpenAI Ads campaign setup","ChatGPT Business Hub setup","business claiming assistance","AI advertising strategy","Business Agent setup"],
  other: {"google-site-verification":"O8ep_k2HdbdWHR0ORg5Wq5IwwjT8SRD47aEED3CERao"},
  openGraph:{type:"website",siteName:"Rehmat Ads",title:"Rehmat Ads | ChatGPT Ads & Business Hub Setup",description:"ChatGPT Ads campaign planning, Business Hub setup and Business Agent configuration support for businesses.",url:SITE_URL,images:[{url:"/assets/rehmat-hero.webp",width:600,height:800,alt:"Rehmat Ali — independent ChatGPT Ads and Business Hub setup specialist"}]},
  twitter:{card:"summary_large_image",title:"Rehmat Ads | ChatGPT Ads & Business Hub Setup",description:"ChatGPT Ads campaign planning, Business Hub setup and Business Agent configuration support.",images:["/assets/rehmat-hero.webp"]},
  icons:{icon:[{url:"/favicon.ico",sizes:"32x32",type:"image/x-icon"},{url:"/assets/icon-192.webp",sizes:"192x192",type:"image/webp"}],apple:[{url:"/apple-icon.webp",sizes:"180x180",type:"image/webp"}]}
};

export default function RootLayout({children}){
  return <html lang="en"><head>
    <link rel="preconnect" href="https://fonts.googleapis.com"/>
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
    <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Manrope:wght@400;500;600;700;800&display=swap"/>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Manrope:wght@400;500;600;700;800&display=swap" media="print" onLoad={(event)=>{event.currentTarget.media="all";}}/>
    <meta name="viewport" content="width=device-width, initial-scale=1"/>
    <meta httpEquiv="x-dns-prefetch-control" content="on"/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g,"\\u003c")}}/>
  </head><body><SiteHeader/><main>{children}</main><ScrollReveal/><SiteFooter/><DeferredChatbot/></body></html>;
}