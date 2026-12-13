import Link from "next/link";
import { notFound } from "next/navigation";
import { industryGuides, getIndustryGuide } from "@/lib/industry-guides";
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
  const title = guide.keyword + " | Setup & Strategy Guide";
  const description = (guide.intro + " Learn what to prepare, how to plan campaigns and where Business Hub may fit.").slice(0, 158);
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
      guide.name + " advertising campaign setup"
    ],
    alternates: { canonical: SITE + "/industries/" + guide.slug },
    openGraph: {
      title,
      description,
      url: SITE + "/industries/" + guide.slug,
      type: "article",
      siteName: "Rehmat Ads"
    },
    twitter: { card: "summary", title, description }
  };
}

function makeFaqSchema(guide) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((faq) => {
      const split = faq.split("? ");
      return {
        "@type": "Question",
        name: split[0] + "?",
        acceptedAnswer: { "@type": "Answer", text: split.slice(1).join("? ") }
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
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.keyword,
    description: guide.intro,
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

  const prepItems = guide.prep
    .split(/, |; /)
    .map((item) => item.trim())
    .filter(Boolean);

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
          <h1>{guide.keyword}: A Practical Guide for {guide.name}</h1>
          <p className="industry-article-lead">{guide.intro}</p>
          <div className="industry-article-meta">
            <span>BY REHMAT ALI</span>
            <span>CHATGPT ADS & BUSINESS HUB</span>
            <span>INDUSTRY-SPECIFIC PREPARATION</span>
          </div>
        </div>
      </header>

      <div className="industry-shell industry-article-layout">
        <article className="industry-article-body">
          <section>
            <p className="industry-kicker">01 / INDUSTRY & SEARCH INTENT</p>
            <h2>How customers in {guide.name.toLowerCase()} compare their options</h2>
            <p>{guide.intro}</p>
            <p>Before a business invests in ChatGPT Ads or changes its online presence, it should understand the questions people ask while comparing providers. For {guide.name.toLowerCase()}, those questions usually relate to the offer, suitability, price or terms, trust signals and the next step. The answers should be visible on the business website—not invented in an advertisement.</p>
            <div className="industry-example">
              <span>ILLUSTRATIVE INDUSTRY SCENARIO</span>
              <p>{guide.scenario}</p>
            </div>
          </section>

          <section>
            <p className="industry-kicker">02 / WEBSITE & OFFER READINESS</p>
            <h2>What to prepare before running ChatGPT Ads</h2>
            <p>A campaign cannot fix unclear product information or a confusing website. First, make the offer understandable and ensure that the landing page answers the questions raised by the ad.</p>
            <ul>
              {prepItems.map((point) => <li key={point}>{point.charAt(0).toUpperCase() + point.slice(1).replace(/[.]$/, "")}.</li>)}
              <li>One clear landing page for each distinct offer or customer need.</li>
              <li>Visible contact details, fulfilment or appointment information, and current terms.</li>
              <li>A working mobile experience and a conversion action that can be measured.</li>
            </ul>
            <p>Keep the business name, website, product or service descriptions and contact details consistent. The business owner or authorised representative should complete any identity or ownership verification personally; never share passwords or one-time verification codes with a freelancer.</p>
          </section>

          <section>
            <p className="industry-kicker">03 / CHATGPT ADS CAMPAIGN PLANNING</p>
            <h2>How to plan an OpenAI Ads campaign for this industry</h2>
            <p>{guide.strategy}</p>
            <p>Start with one primary outcome: a completed purchase, qualified enquiry, appointment request, booking or another action that matters to the business. Then align the campaign message, audience assumptions and landing page with that outcome. A strong campaign brief should explain who the offer is for, what makes it relevant, what the customer should do next and how success will be measured.</p>
            <ul>
              <li><strong>Campaign objective:</strong> choose one measurable business outcome before launch.</li>
              <li><strong>Message angle:</strong> lead with a real product, service or customer benefit that the website can substantiate.</li>
              <li><strong>Destination:</strong> send visitors to the most relevant product, service or booking page.</li>
              <li><strong>Measurement:</strong> define conversion events and use available platform reporting alongside website analytics.</li>
            </ul>
            <p>Do not assume every business, product or country is eligible. Review the current advertising policies and account availability before committing budget. Platform access, approval and performance are not guaranteed.</p>
          </section>

          <section>
            <p className="industry-kicker">04 / CHATGPT BUSINESS HUB</p>
            <h2>Business Hub profile setup and business information</h2>
            <p>ChatGPT Business Hub is separate from paid advertising. Eligible businesses may be able to claim or add a profile, provide accurate business details and use available profile features. The exact claiming and verification options depend on the business type, location and the methods shown in the product.</p>
            <p>For {guide.name.toLowerCase()}, the business should prepare its official name, website, contact information, location or service area, and accurate descriptions of its products or services. Only an owner or authorised representative should complete ownership and identity checks.</p>
            <p>Claiming a profile is not a paid ranking shortcut and does not guarantee higher visibility, recommendations, leads or sales in ChatGPT. Eligible businesses may also see Business Agent features; an agent should be reviewed and tested against real customer questions before it is published.</p>
          </section>

          <section>
            <p className="industry-kicker">05 / TRACKING & PERFORMANCE</p>
            <h2>What should this business measure?</h2>
            <p>Choose metrics that connect to the business outcome. For an ecommerce offer, that may include product views, add-to-cart actions and purchases. For a service business, it may be qualified enquiries, calls or completed bookings. Clicks and impressions can help diagnose delivery, but they are not proof of business results.</p>
            <p>Use UTM parameters where appropriate, check that analytics events fire correctly and document what each report can—and cannot—attribute to the campaign. Compare performance over a meaningful period and avoid promising a fixed return on ad spend, lead volume or ranking position.</p>
          </section>

          <section>
            <p className="industry-kicker">06 / LAUNCH CHECKLIST</p>
            <h2>A practical pre-launch checklist</h2>
            <ul>
              <li>The business and advertised offer meet the current platform requirements.</li>
              <li>Product or service details, pricing conditions and policies are accurate.</li>
              <li>The landing page matches the ad message and works on mobile.</li>
              <li>The conversion action and analytics measurement have been tested.</li>
              <li>The account owner has completed any required verification.</li>
              <li>Budget, responsibilities, reporting cadence and approval steps are agreed.</li>
            </ul>
          </section>

          <section className="industry-faq-section">
            <p className="industry-kicker">COMMON BUYER QUESTIONS</p>
            <h2>Frequently asked questions about ChatGPT Ads for {guide.name.toLowerCase()}</h2>
            {guide.faqs.map((faq) => {
              const [question, ...answer] = faq.split("? ");
              return <details key={faq}><summary>{question}?</summary><p>{answer.join("? ")}</p></details>;
            })}
          </section>

          <section className="industry-source-note">
            <h2>Official platform references</h2>
            <p>Product availability, verification methods and advertising rules can change. Use the current official documentation when checking a real business or campaign:</p>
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
            <span>RELATED INDUSTRY GUIDES</span>
            <h3>Keep exploring</h3>
            {related.map((item) => <Link key={item.slug} href={"/industries/" + item.slug}>{item.name} <b>↗</b></Link>)}
            <Link href="/industries">Browse all industries ↗</Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
