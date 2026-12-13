import Link from "next/link";
import { notFound } from "next/navigation";
import { industryGuides, getIndustryGuide } from "@/lib/industry-guides";
import { industryContent } from "@/lib/industry-content";
import "../industries.css";

const SITE = "https://ads.vezelai.online";
const ADS_POLICY = "https://openai.com/policies/ad-policies/";
const BUSINESS_HUB_GUIDE = "https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt";

export function generateStaticParams() {
  return industryGuides.map((guide) => ({ slug: guide.slug }));
}

export function generateMetadata({ params }) {
  const guide = getIndustryGuide(params.slug);
  if (!guide) return {};
  const detail = industryContent[guide.slug];
  const title = guide.keyword + " | Rehmat Ads";
  const description = ("See how ChatGPT Ads, Business Hub and an available Business Agent can help " + guide.name.toLowerCase() + " improve AI-era discovery, trust and customer enquiries.").slice(0, 158);
  const businessTerm = "ChatGPT Business Hub for " + guide.name.toLowerCase();
  return {
    title,
    description,
    keywords: [
      guide.keyword,
      "OpenAI Ads for " + guide.name.toLowerCase(),
      businessTerm,
      "ChatGPT advertising setup",
      "ChatGPT Ads campaign management",
      guide.name + " AI advertising strategy",
      guide.name + " advertising campaign setup",
      ...(detail ? detail.intent.split(", ").map((term) => term.trim()) : [])
    ],
    alternates: { canonical: SITE + "/industries/" + guide.slug },
    openGraph: { title, description, url: SITE + "/industries/" + guide.slug, type: "article", siteName: "Rehmat Ads" },
    twitter: { card: "summary", title, description }
  };
}

function splitFaq(faq) {
  const index = faq.indexOf("?");
  if (index < 0) return { question: faq, answer: "" };
  return { question: faq.slice(0, index + 1), answer: faq.slice(index + 1).trim() };
}

function makeFaqSchema(guide) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((faq) => {
      const { question, answer } = splitFaq(faq);
      return {
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer }
      };
    })
  };
}

export default function IndustryGuidePage({ params }) {
  const guide = getIndustryGuide(params.slug);
  if (!guide) notFound();

  const related = industryGuides
    .filter((item) => item.slug !== guide.slug && item.category === guide.category)
    .slice(0, 3);
  const pageUrl = SITE + "/industries/" + guide.slug;
  const detail = industryContent[guide.slug] || {
    intent: guide.keyword,
    decisions: guide.prep,
    adAngle: guide.strategy,
    hubRole: "Keep official business information accurate and follow the current product claiming process.",
    outcome: "qualified enquiries and completed conversions"
  };
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.keyword,
    description: "How " + guide.name + " can use eligible ChatGPT Ads, Business Hub profile setup and an available Business Agent to support AI-era discovery and customer enquiries.",
    author: { "@type": "Person", name: "Rehmat Ali", url: SITE + "/about" },
    publisher: { "@type": "Organization", name: "Rehmat Ads", url: SITE },
    mainEntityOfPage: pageUrl,
    about: [guide.name, "ChatGPT Ads", "OpenAI advertising", "ChatGPT Business Hub"]
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: "Industries", item: SITE + "/industries" },
      { "@type": "ListItem", position: 3, name: guide.name, item: pageUrl }
    ]
  };
  const prepItems = guide.prep.split(/, |; /).map((item) => item.trim()).filter(Boolean);

  return (
    <main className="industry-article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(makeFaqSchema(guide)).replace(/</g, "\\u003c") }} />

      <header className="industry-article-hero">
        <div className="industry-shell">
          <nav className="industry-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span>/</span><Link href="/industries">Industries</Link><span>/</span><span>{guide.name}</span>
          </nav>
          <p className="industry-kicker">{guide.category.toUpperCase()} / INDUSTRY PLAYBOOK</p>
          <h1>{guide.keyword}</h1>
          <p className="industry-article-lead">Turn ChatGPT discovery into a clearer path to your business. See what changes when {guide.name.toLowerCase()} combines eligible ChatGPT Ads campaigns with an accurate Business Hub profile and, where available, a Business Agent.</p>
          <div className="industry-article-meta">
            <span>BY REHMAT ALI</span><span>CHATGPT ADS & BUSINESS HUB</span><span>INDUSTRY-SPECIFIC GUIDANCE</span>
          </div>
        </div>
      </header>

      <div className="industry-shell industry-article-layout">
        <article className="industry-article-body">
          <section className="industry-value-section">
            <p className="industry-kicker">THE AI-ERA BUSINESS SHIFT</p>
            <h2>What changes for your ${guide.name.toLowerCase()} business?</h2>
            <div className="industry-before-after">
              <div className="industry-value-card industry-before">
                <span>BEFORE</span>
                <h3>Customers have to find and figure you out.</h3>
                <p>Your business depends on its existing discovery channels. Potential customers still need to search across pages to compare ${detail.decisions.toLowerCase()} and work out whether your business is the right fit.</p>
              </div>
              <div className="industry-value-card industry-after">
                <span>AFTER — WITH CHATGPT ADS + BUSINESS HUB</span>
                <h3>Your business is prepared for AI-led discovery.</h3>
                <p><strong>ChatGPT Ads:</strong> Build eligible campaigns around ${detail.intent.split(", ").slice(0,3).join(", ")} and send interested people to the most relevant page.</p>
                <p><strong>Business Hub:</strong> Set up your official business profile with accurate identity, website, category, location and contact details.</p>
                <p><strong>Business Agent:</strong> Where available, configure approved business information to help answer common customer questions and guide the next step.</p>
              </div>
            </div>
            <div className="industry-implementation">
              <p className="industry-kicker">WHAT GETS IMPLEMENTED</p>
              <div className="industry-implementation-grid">
                <div><b>01 / Ads campaign</b><p>${detail.adAngle}</p></div>
                <div><b>02 / Business profile</b><p>${detail.hubRole}</p></div>
                <div><b>03 / Customer journey</b><p>${guide.scenario}</p></div>
                <div><b>04 / Measurement</b><p>Track ${detail.outcome} with suitable landing pages, UTM links and available analytics. Results depend on eligibility, campaign approval, budget and market response.</p></div>
              </div>
            </div>
          </section>

          <section className="industry-expand-section">
            <p className="industry-kicker">MORE INDUSTRY GUIDANCE</p>
            <h2>Explore the practical details</h2>
            <details>
              <summary>Website and offer readiness</summary>
              <div className="industry-detail-content">
                <p>Before investing in advertising, make the offer easy to understand. For {guide.name.toLowerCase()}, customers should be able to verify the details that influence their decision.</p>
                <ul>
                  {prepItems.map((point) => <li key={point}>{point.charAt(0).toUpperCase() + point.slice(1).replace(/[.]$/, "")}.</li>)}
                  <li>Use a relevant landing page for each distinct offer or customer need.</li>
                  <li>Keep contact details, fulfilment or appointment information, and terms easy to find.</li>
                  <li>Test the mobile experience and the conversion action before launch.</li>
                </ul>
                <p>Keep the business name, website, product or service descriptions and contact details consistent. The business owner or authorised representative should complete identity and ownership verification personally. Never share passwords or one-time verification codes with a freelancer.</p>
              </div>
            </details>
            <details>
              <summary>ChatGPT Ads campaign strategy</summary>
              <div className="industry-detail-content">
                <p>{guide.strategy}</p>
                <p>{detail.adAngle} Build the campaign around one primary business outcome. Align the message, destination page and measurement with that outcome. ChatGPT Ads appear in a conversational discovery experience; they should not be treated as a simple copy of keyword-bidding search campaigns.</p>
                <ul>
                  <li><strong>Objective:</strong> choose one measurable business outcome before launch.</li>
                  <li><strong>Message:</strong> use a real customer benefit the website can substantiate.</li>
                  <li><strong>Destination:</strong> send visitors to the most relevant product, service or booking page.</li>
                  <li><strong>Measurement:</strong> define conversion events and use available platform reporting with website analytics.</li>
                </ul>
                <p>Do not assume every business, product or country is eligible. Review current advertising policies and account availability before committing budget. Access, approval and performance are not guaranteed.</p>
              </div>
            </details>
            <details>
              <summary>ChatGPT Business Hub for this industry</summary>
              <div className="industry-detail-content">
                <p>ChatGPT Business Hub is separate from paid advertising. Eligible businesses may be able to claim or add a profile, provide accurate business details and use available profile features. Claiming and verification options depend on business type, location and the methods shown in the product.</p>
                <p>{detail.hubRole} Prepare the official business name, website, contact information, location or service area and accurate service or product descriptions. Only an owner or authorised representative should complete ownership and identity checks.</p>
                <p>A profile claim is not a paid ranking shortcut and does not guarantee higher visibility, recommendations, leads or sales in ChatGPT. If Business Agent features are available, review and test the agent against real customer questions before publishing.</p>
              </div>
            </details>
            <details>
              <summary>Tracking, outcomes and launch checklist</summary>
              <div className="industry-detail-content">
                <p>For {guide.name.toLowerCase()}, useful outcome measures include {detail.outcome}. Choose metrics that reflect commercial value. Impressions and clicks can help diagnose delivery, but they are not proof of business results.</p>
                <p>Use UTM parameters where appropriate, test analytics events and document what each report can—and cannot—attribute to the campaign. Avoid promising a fixed return on ad spend, lead volume or ranking position.</p>
                <ul>
                  <li>Confirm current platform and product eligibility.</li>
                  <li>Check that offer details, pricing conditions and policies are accurate.</li>
                  <li>Test the landing page, conversion action and analytics on mobile.</li>
                  <li>Agree on budget, responsibilities, reporting and approval steps.</li>
                </ul>
              </div>
            </details>
          </section>

          <section className="industry-faq-section">
            <p className="industry-kicker">COMMON BUYER QUESTIONS</p>
            <h2>FAQs: ChatGPT Ads for {guide.name.toLowerCase()}</h2>
            {guide.faqs.map((faq) => {
              const { question, answer } = splitFaq(faq);
              return <details key={faq}><summary>{question}</summary><p>{answer}</p></details>;
            })}
          </section>

          <section className="industry-source-note">
            <h2>Official platform references</h2>
            <p>Availability, verification methods and advertising rules can change. Check the current official documentation before making a business decision:</p>
            <p><a href={ADS_POLICY} target="_blank" rel="noreferrer">OpenAI Advertising Policies</a> · <a href={BUSINESS_HUB_GUIDE} target="_blank" rel="noreferrer">Setting up your business on ChatGPT</a></p>
            <p>This guide is educational. It does not confirm eligibility, guarantee approval or promise advertising performance.</p>
          </section>
        </article>

        <aside className="industry-article-aside">
          <div className="industry-aside-card">
            <span>NEED A PRACTICAL PLAN?</span>
            <h3>Prepare your next step with clarity.</h3>
            <p>Get support with campaign research, ChatGPT Ads preparation or Business Hub profile setup. The business owner keeps control of account access and verification.</p>
            <Link href="/chatgpt-ads">ChatGPT Ads support ↗</Link>
            <Link href="/business-hub">Business Hub support ↗</Link>
            <a href="https://www.fiverr.com/s/lr33KBb" target="_blank" rel="noreferrer">Discuss your project on Fiverr ↗</a>
          </div>
          <div className="industry-aside-card industry-related">
            <span>RELATED INDUSTRY GUIDES</span><h3>Keep exploring</h3>
            {related.map((item) => <Link key={item.slug} href={"/industries/" + item.slug}>{item.name} <b>↗</b></Link>)}
            <Link href="/industries">Browse all industries ↗</Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
