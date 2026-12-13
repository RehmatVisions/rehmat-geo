import Link from "next/link";
import s from "./case.module.css";

export const metadata = {
 title: "ChatGPT Ads & Business Hub Workflow | Rehmat Ads",
 description: "A practical demonstration of Rehmat Ads campaign planning and ChatGPT Business Hub preparation workflows.",
 alternates: { canonical: "/case-studies" },
};

const overview = [
 ["Project", "Rehmat Ads Portfolio", "Personal service demonstration"],
 ["Focus", "ChatGPT Ads", "Campaign strategy and setup preparation"],
 ["Second focus", "Business Hub", "Listing research and verification guidance"],
 ["Additional support", "Business Agents", "Preparation and configuration where available"],
 ["Delivery", "Remote", "Fiverr-based client communication"],
 ["Approach", "Evidence-led", "No invented results or approval guarantees"],
];

const capabilities = [
 ["01", "Campaign planning", "Define campaign objectives, target markets, audience intent, ad messaging and a practical pre-launch checklist."],
 ["02", "Research and positioning", "Review the business offer, relevant customer questions and competitor messaging to inform campaign decisions."],
 ["03", "Measurement preparation", "Organize tracking requirements, UTM conventions, conversion-event considerations and reporting expectations."],
 ["04", "Business profile preparation", "Research an existing listing, review eligibility information and prepare accurate business details for the owner."],
 ["05", "Verification guidance", "Explain available verification steps while keeping passwords, OTPs and account ownership under the client's control."],
 ["06", "Agent configuration planning", "Organize business knowledge, intended tasks and response boundaries for an available Business Agent feature."],
];

export default function CaseStudies() {
 return <>
  <div className={s.hero}>
   <div className={s.label}><span className={s.labelDot}/> Rehmat Ads · Service workflow</div>
   <h1 className={s.heroTitle}>A clearer path from <em>platform research</em> to business-ready setup.</h1>
   <p className={s.heroSub}>This portfolio demonstration explains how Rehmat Ads approaches ChatGPT Ads campaign preparation and ChatGPT Business Hub setup. It describes the service workflow—not a client result or a promise of platform approval.</p>
   <div className={s.heroDivider}/>
   <div className={s.metaGrid}>{overview.map(([label,value,sub])=><div className={s.metaCell} key={label}><span className={s.metaLabel}>{label}</span><strong className={s.metaValue}>{value}</strong><span className={s.metaValueSmall}>{sub}</span></div>)}</div>
  </div>

  <section className={s.section}>
   <p className={s.eyebrow}><span className={s.eyebrowDot}/> What the work covers</p>
   <h2 className={s.sectionTitle}>Practical support, <em>clearly scoped.</em></h2>
   <p className={s.sectionLead}>Each project starts by checking the client&apos;s business, platform access, objective and requested deliverables. The work is then scoped to what can be verified and completed within the available account permissions.</p>
   <div className={s.challengeGrid}>{capabilities.map(([n,title,body])=><article className={s.challengeCard} key={n}><span className={s.challengeNum}>{n}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}</div>
  </section>

  <section className={s.sectionAlt}><div className={s.sectionAltInner}>
   <p className={s.eyebrow}><span className={s.eyebrowDot}/> Project workflow</p>
   <h2 className={s.sectionTitle}>A transparent process from <em>brief to handover.</em></h2>
   <div className={s.roadmap}>{[
    ["01","Understand","Review the business, offer, market, objective and current platform access."],
    ["02","Research","Check relevant platform options, available eligibility information and business details."],
    ["03","Prepare","Develop the agreed campaign plan, profile content or agent configuration outline."],
    ["04","Review","Check deliverables against the agreed scope and flag any unresolved platform requirements."],
    ["05","Handover","Provide the final materials, status summary and recommended next steps."]
   ].map(([n,title,body])=><article className={s.roadmapStep} key={n}><span className={s.roadmapNum}>{n} / STEP</span><h3>{title}</h3><p>{body}</p></article>)}</div>
  </div></section>

  <section className={s.section}>
   <div className={s.disclaimerBox}><strong>Important:</strong> Rehmat Ads is an independent service brand and is not affiliated with or endorsed by OpenAI. Platform access, advertising approval, Business Hub eligibility, verification options and product features are controlled by OpenAI. Campaign performance is not guaranteed. Clients retain control of passwords, OTPs and sensitive account verification.</div>
   <div className={s.resultsBox}><div className={s.resultsIcon}>↗</div><h3>Have a project in mind?</h3><p>Share your business website, target market and goal. Rehmat Ads can review the requirements and confirm a suitable service scope before you order.</p><div className={s.resultsMeta}><Link className={s.queryTag} href="/chatgpt-ads">ChatGPT Ads service ↗</Link><Link className={s.queryTag} href="/business-hub">Business Hub service ↗</Link></div></div>
  </section>
 </>;
}
