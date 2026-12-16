import PageIntro from "@/components/PageIntro";
export const metadata={title:"ChatGPT Business Hub Setup & Claiming",description:"ChatGPT Business Hub profile setup and claiming assistance for eligible businesses. VezelAI helps research existing listings, prepare accurate company information, review profile details and guide owners through available website or phone verification steps.",alternates:{canonical:"/business-hub"}};
const steps=[
["Eligibility assessment","Review business type, country, website and the available claim route against OpenAI’s current requirements."],
["Existing listing research","Search for the business profile and check whether the name, website, address and other details match."],
["Business information preparation","Prepare a clear business description, category, contact information, website details and product information where relevant."],
["Claiming & verification guidance","Walk through the verification options displayed by Business Hub. The business owner or authorized representative must complete identity and authority checks."],
["Profile review & checklist","Review the submitted details, identify missing items and provide a final handover checklist with next steps."]
];
const faqs=[
["Who can claim a business?","The person claiming must own the business or be authorized to represent it, and must complete the verification OpenAI requires. OpenAI makes the final decision."],
["Can a Pakistan-based online service business claim a profile?","OpenAI’s November 19, 2026 update says ecommerce and online service businesses outside the U.S. are eligible to claim their business and publish agents. The actual claim route and verification options still depend on the business and its location."],
["Can every local shop or clinic add a new listing?","No. OpenAI says local stores and restaurants generally need to search for an existing listing; outside the U.S., some existing listings may be claimable by phone or website domain. Adding a new local listing is generally unavailable."],
["Do I need to share my password or OTP with you?","No. Keep passwords, OTPs and identity documents private. You complete sign-in and sensitive verification steps yourself. we can guide you through the process and review non-sensitive information."],
["Does claiming guarantee that ChatGPT recommends my business?","No. Claiming lets an eligible business manage information and access available insights after approval. It does not guarantee recommendations, rankings, traffic or sales."]
];
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer }
  }))
};

export default function BusinessHub(){return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema).replace(/</g,"\\u003c")}}/>
<PageIntro eyebrow="Second core service · Business profile" title="Claim and set up your ChatGPT Business Hub profile." description="Get practical help researching your listing, checking eligibility, preparing business information and understanding the claim and verification process. You remain in control of your account and sensitive verification steps."/>
<section className="content-section"><div className="new-page-intro"><p className="eyebrow">What the service includes</p><h2>Get your business information <em>ready for review.</em></h2><p>Business Hub gives eligible businesses a way to claim and manage their presence in ChatGPT. After approval and the required verification, businesses can update key information, share product details and access aggregated insights such as mentions and website clicks.</p></div><div className="new-deliverable-grid">{steps.map(([t,d],i)=><article key={t}><span>0{i+1}</span><h3>{t}</h3><p>{d}</p></article>)}</div></section>
<section className="new-hub-eligibility"><div className="wrap"><p className="eyebrow">Important eligibility notes</p><h2>Different business types can have <em>different claim routes.</em></h2><div className="new-eligibility-grid"><article><h3>Ecommerce & online services</h3><p>OpenAI’s November 19, 2026 update extended eligibility to ecommerce and online service businesses outside the U.S. Claiming and agent features remain subject to availability and verification.</p></article><article><h3>Local stores & restaurants</h3><p>Search for an existing listing first. Some listings outside the U.S. may offer phone or website-domain verification. Creating a new local listing is generally unavailable.</p></article><article><h3>Authorized representatives</h3><p>You must own the business or be authorized to represent it. The business owner or authorized representative completes the identity and authority verification.</p></article></div></div></section>
<section className="new-process section-pad"><div className="wrap"><p className="eyebrow">How we work together</p><h2>Guidance without taking over <em>your account.</em></h2><div className="new-process-grid">{[["01","You share","Business name, website, location and your role."],["02","we research","Existing listing, current eligibility guidance and information gaps."],["03","We prepare","Description, category, website and contact details."],["04","You verify","You complete sign-in, OTP, identity and authority checks directly."],["05","we review","You receive a final checklist and a summary of the setup status."]].map(([n,t,d])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>
<section className="new-faq-block"><div className="wrap"><p className="eyebrow">Frequently asked questions</p><div className="faq-list">{faqs.map(([q,a])=><details key={q}><summary><h2>{q}</h2></summary><p>{a}</p></details>)}</div><p className="new-source-note">Official guidance: <a href="https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt" target="_blank" rel="noopener noreferrer">Setting up your business on ChatGPT ↗</a> · <a href="https://openai.com/index/introducing-businesses-chatgpt/" target="_blank" rel="noopener noreferrer">Introducing Businesses in ChatGPT ↗</a></p></div></section>
<section className="cta-band"><p className="eyebrow">Check your business first</p><h2>Let’s review your business type and claim options before you order.</h2><a className="button button-dark" href="https://www.fiverr.com/s/Dm5WZma" target="_blank" rel="noopener noreferrer">Ask VezelAI about Business Hub setup ↗</a></section>
</>}