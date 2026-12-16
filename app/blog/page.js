import Link from "next/link";
import PageIntro from "@/components/PageIntro";

export const metadata = {
  title: "ChatGPT Ads & Business Hub Industry Guides | VezelAI",
  description: "Explore industry-specific guidance for ChatGPT Ads setup, OpenAI advertising campaigns, ChatGPT Business Hub profiles and Business Agent preparation for ecommerce, local businesses and service companies.",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
  return <>
    <PageIntro eyebrow="VezelAI journal" title="Useful answers for businesses exploring AI-powered discovery." description="Read practical guides about ChatGPT Ads, Business Hub preparation, campaign planning and the questions that matter across different industries." />
    <section className="wrap" style={{paddingTop: "28px", paddingBottom: "76px"}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:"18px"}}>
        <Link href="/industries" style={{display:"block",padding:"30px",border:"1px solid #dce5dc",borderRadius:"14px",background:"#f0f4ef",color:"#17251d"}}>
          <p style={{fontSize:"10px",letterSpacing:".16em",fontWeight:800,color:"#52765d"}}>INDUSTRY PLAYBOOKS</p><h2 style={{fontSize:"28px",lineHeight:1.15,margin:"12px 0"}}>Find the guide for your business.</h2><p style={{fontSize:"14px",lineHeight:1.7,color:"#657168"}}>Explore dedicated guides for footwear, fashion, home, travel, local services, education, software and more.</p><strong style={{fontSize:"12px"}}>Explore all industries ↗</strong>
        </Link>
        <Link href="/insights" style={{display:"block",padding:"30px",border:"1px solid #dce5dc",borderRadius:"14px",background:"#fff",color:"#17251d"}}>
          <p style={{fontSize:"10px",letterSpacing:".16em",fontWeight:800,color:"#52765d"}}>PLATFORM INSIGHTS</p><h2 style={{fontSize:"28px",lineHeight:1.15,margin:"12px 0"}}>Understand the platform before you launch.</h2><p style={{fontSize:"14px",lineHeight:1.7,color:"#657168"}}>Read practical explainers about campaign preparation, Business Hub, eligibility, measurement and Business Agents.</p><strong style={{fontSize:"12px"}}>Read platform insights ↗</strong>
        </Link>
      </div>
    </section>
  </>;
}
