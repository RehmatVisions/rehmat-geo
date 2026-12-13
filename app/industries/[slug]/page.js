import Link from "next/link";
import { notFound } from "next/navigation";
import { industryGuides, getIndustryGuide } from "@/lib/industry-guides";
import "../industries.css";

const SITE = "https://ads.vezelai.online";
export function generateStaticParams() { return industryGuides.map((guide) => ({ slug: guide.slug })); }
export function generateMetadata({ params }) {
  const guide = getIndustryGuide(params.slug);
  if (!guide) return {};
  return {
    title: guide.keyword + " | Industry Guide",
    description: guide.intro,
    keywords: [guide.keyword, "OpenAI Ads for " + guide.name.toLowerCase(), "ChatGPT Business Hub for " + guide.name.toLowerCase(), guide.name + " AI advertising", "ChatGPT advertising strategy"],
    alternates: { canonical: SITE + "/industries/" + guide.slug },
    openGraph: { title: guide.keyword, description: guide.intro, url: SITE + "/industries/" + guide.slug, type: "article" }
  };
}

export default function IndustryGuidePage({ params }) {
  const guide = getIndustryGuide(params.slug);
  if (!guide) notFound();
  const related = industryGuides.filter((item) => item.slug !== guide.slug && (item.category === guide.category || ["Consumer Goods","Local Services","Digital Products"].includes(item.category))).slice(0,3);
  const faqSchema = { "@context":"https://schema.org", "@type":"Article", headline:guide.keyword, description:guide.intro, author:{"@type":"Person",name:"Rehmat Ali"}, publisher:{"@type":"Organization",name:"Rehmat Ads"}, mainEntityOfPage:SITE + "/industries/" + guide.slug };
  const questions = { "@context":"https://schema.org", "@type":"FAQPage", mainEntity:guide.faqs.map((faq) => { const parts=faq.split("? "); return {"@type":"Question",name:parts[0]+"?",acceptedAnswer:{"@type":"Answer",text:parts.slice(1).join("? ")}}; }) };
  return <main className="industry-article">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema)}} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(questions)}} />
    <header className="industry-article-hero"><div className="industry-shell"><div className="industry-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/industries">Industries</Link><span>/</span><span>{guide.name}</span></div><p className="industry-kicker">{guide.category.toUpperCase()} / INDUSTRY PLAYBOOK</p><h1>{guide.keyword}</h1><p className="industry-article-lead">{guide.intro}</p><div className="industry-article-meta"><span>REHMAT ADS FIELD GUIDE</span><span>BUSINESS PREPARATION & STRATEGY</span></div></div></header>
    <div className="industry-shell industry-article-layout"><article className="industry-article-body">
      <section><p className="industry-kicker">01 / START WITH THE CUSTOMER</p><h2>What customers in this industry need to know</h2><p>People rarely choose a product or service from a headline alone. They compare options, ask practical questions and look for evidence that an offer fits their situation. For {guide.name.toLowerCase()}, that means making the buying details clear before investing in a campaign.</p><p>{guide.intro}</p><div className="industry-example"><span>ILLUSTRATIVE BUSINESS SCENARIO</span><p>{guide.scenario}</p></div></section>
      <section><p className="industry-kicker">02 / GET THE FOUNDATIONS RIGHT</p><h2>What your business should prepare</h2><p>Start with the information a real customer would need to make a confident decision. Review your website as if you had never seen the business before.</p><ul>{guide.prep.split(", ").map((point) => <li key={point}>{point.charAt(0).toUpperCase()+point.slice(1)}.</li>)}</ul><p>Consistency matters. Your business identity, website, offer and contact information should describe the same real organisation. If an owner or authorised representative must complete verification, keep account credentials and one-time codes private.</p></section>
      <section><p className="industry-kicker">03 / PLAN THE ADVERTISING EXPERIENCE</p><h2>How to approach ChatGPT Ads</h2><p>A useful campaign begins with one clear business objective. Decide whether the priority is product discovery, qualified enquiries, bookings or completed purchases. The objective should shape the message, destination page and measurement plan.</p><p>{guide.strategy}</p><p>Write ad copy in the language customers use when comparing options. Be specific about what is offered, avoid unsupported superlatives and make sure the landing page delivers what the ad promises. Start with a small set of meaningful message variations rather than changing many elements at once.</p></section>
      <section><p className="industry-kicker">04 / BUSINESS INFORMATION & DISCOVERY</p><h2>Where Business Hub may fit</h2><p>Business Hub is a separate consideration from paid advertising. Where the product is available and a business is eligible to claim a profile, accurate business information can help establish a clearer official presence. It should not be treated as a paid ranking shortcut or a guarantee that ChatGPT will recommend a business.</p><p>Prepare the official business name, website, contact information and supporting details. Follow only the verification options shown in the product and have the owner or authorised representative complete sensitive steps.</p></section>
      <section><p className="industry-kicker">05 / MEASUREMENT & NEXT STEPS</p><h2>Measure what matters</h2><p>Before launch, define the conversion you care about and confirm that the website can record it. Depending on the business, this may be a completed order, qualified form, booked appointment or meaningful enquiry. Keep platform-reported metrics separate from website analytics and explain attribution limitations in reports.</p><p>Do not judge a campaign by clicks alone. Review the quality of traffic, landing-page behaviour and the actions that matter to the business. Use early results to decide what to test next, not to promise a result that has not been proven.</p></section>
      <section className="industry-faq-section"><p className="industry-kicker">COMMON QUESTIONS</p><h2>Frequently asked questions</h2>{guide.faqs.map((faq) => { const [question,...answer]=faq.split("? "); return <details key={faq}><summary>{question}?</summary><p>{answer.join("? ")}</p></details>; })}</section>
      <section className="industry-source-note"><h2>Check the current rules</h2><p>Advertising categories, country availability, verification requirements and product features can change. This guide is educational and does not confirm approval for a particular business. Review the <a href="https://openai.com/policies/ad-policies/" target="_blank" rel="noreferrer">official OpenAI Ads Policies</a> and <a href="https://help.openai.com/en/articles/20001534-troubleshooting-onboarding-and-policy-issues-in-ads-manager" target="_blank" rel="noreferrer">Ads Manager eligibility guidance</a> before making a decision.</p></section>
    </article>
    <aside className="industry-article-aside"><div className="industry-aside-card"><span>NEED A HAND?</span><h3>Turn the research into a practical plan.</h3><p>Get help preparing your ChatGPT Ads campaign or Business Hub profile—with eligibility and account ownership kept clear.</p><Link href="/chatgpt-ads">ChatGPT Ads support ↗</Link><Link href="/business-hub">Business Hub support ↗</Link><a href="https://www.fiverr.com/s/lr33KBb" target="_blank" rel="noreferrer">Discuss your project on Fiverr ↗</a></div><div className="industry-aside-card industry-related"><span>KEEP EXPLORING</span><h3>Related playbooks</h3>{related.map((item) => <Link key={item.slug} href={"/industries/"+item.slug}>{item.name} <b>↗</b></Link>)}<Link href="/industries">View all industries ↗</Link></div></aside></div>
  </main>;
}
