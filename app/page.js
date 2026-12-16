import Link from "next/link";
import HoverVideo from "@/components/HoverVideo";
import AnimatedStat from "@/components/AnimatedStat";
export const metadata = {
  title: "VezelAI | ChatGPT Ads Agency & Business Hub Specialists",
  description: "VezelAI is a founder-led specialist agency by Rehmat Ali and Quinn, helping businesses with ChatGPT Ads setup, OpenAI advertising campaigns, ChatGPT Business Hub claiming and Business Agent preparation.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "VezelAI | ChatGPT Ads Agency & Business Hub Specialists",
    description: "ChatGPT Ads campaign setup, Business Hub profile claiming and Business Agent preparation from VezelAI founders Rehmat Ali and Quinn.",
    url: "/"
  }
};

const services = [
  { n: "01", title: "ChatGPT Ads Strategy & Setup", text: "Plan a campaign around your offer, audience, objective and budget. Prepare campaign structure, ad messaging and a practical pre-launch checklist.", href: "/chatgpt-ads", tag: "PRIMARY SERVICE" },
  { n: "02", title: "ChatGPT Business Hub Setup", text: "Research your existing business listing, assess eligibility, prepare accurate profile information and guide the claiming and verification process.", href: "/business-hub", tag: "BUSINESS PROFILE" },
  { n: "03", title: "Business Agent Setup", text: "Prepare your business knowledge and agent boundaries. Available as an early-bird add-on with Business Hub profile claims while the offer is active.", href: "/business-hub", tag: "EARLY-BIRD ADD-ON" }
];

const insights = [
  ["ChatGPT Ads", "What businesses should prepare before launching ChatGPT Ads", "A practical checklist covering campaign goals, audience intent, creative, budgets and measurement."],
  ["Business Hub", "What claiming a business in ChatGPT actually changes", "Understand profile ownership, verification, product information and the insights available after approval."],
  ["Advertising", "How to write ad copy for conversational discovery", "Move beyond generic promotional language and connect your offer to the questions customers are already asking."],
  ["Business Hub", "Business Hub eligibility: what to check before you apply", "A clear look at business type, location, website and the verification options OpenAI may offer."],
  ["Measurement", "What should a ChatGPT Ads campaign report include?", "Separate impressions, clicks, conversions and assisted outcomes so a campaign report stays useful."],
  ["Business Agents", "What to prepare before configuring a Business Agent", "Organize your business information, use cases and response boundaries before setup."]
];

export default function HomePage() {
  return <div className="new-home">
    <section className="new-hero new-hero-rebuilt">
      <div className="new-hero-copy">
        <p className="eyebrow"><span className="eyebrow-dot"/> CHATGPT ADS · BUSINESS HUB · BUSINESS AGENTS</p>
        <h1>Make your business <em>ready for ChatGPT.</em></h1>
        <p className="hero-brand-line">VezelAI crafts ChatGPT Ads campaigns, Business Hub profiles and practical AI business experiences.</p>
        <p className="new-hero-lead">Prepare your ChatGPT Ads campaigns, claim and manage your Business Hub profile, and shape a Business Agent that helps customers understand what you offer and where to go next.</p>
        <div className="new-hero-actions">
          <a className="button button-orange" href="https://www.fiverr.com/s/Dm5WZma" target="_blank" rel="noopener noreferrer">Plan my ChatGPT Ads ↗</a>
          <a className="button button-outline" href="https://www.fiverr.com/s/Dm5WZma" target="_blank" rel="noopener noreferrer">Set up my Business Hub ↗</a>
        </div>
        <div className="hero-specialty-row"><span>01&nbsp; CHATGPT ADS</span><span>02&nbsp; BUSINESS HUB</span><span>03&nbsp; BUSINESS AGENTS</span></div>
        <p className="hero-location-note">Working remotely with businesses worldwide · Based in Lahore, Pakistan</p>
      </div>
      <div className="new-hero-visual hero-agent-visual" aria-label="VezelAI Business Hub and Business Agent demonstration">
        <HoverVideo />
      </div>
    </section>

    <section className="vezelai-team-section">
      <div className="wrap">
        <div className="team-section-topline"><span>THE PEOPLE BEHIND VEZELAI</span><span>01 — 02 / FOUNDERS</span></div>
        <div className="team-intro-heading">
          <p className="eyebrow">A FOUNDER-LED SPECIALIST AGENCY</p>
          <h2>Two founders.<br/><em>One shared mission.</em></h2>
          <p>We’re Rehmat Ali and Quinn, co-founders of VezelAI. We work together on ChatGPT Ads and Business Hub projects—from the first strategy conversation to the final review.</p>
        </div>
        <div className="founder-pair-grid">
          <article className="founder-card">
            <div className="founder-photo founder-photo-rehmat"><img className="founder-avatar-image" src="/assets/rehmat.jpg" alt="Rehmat Ali, VezelAI co-founder" width="160" height="160" loading="lazy" decoding="async"/></div>
            <div className="founder-card-content">
              <p className="founder-kicker">CO-FOUNDER · VEZELAI</p>
              <h3>Rehmat Ali</h3>
              <p className="founder-role">ChatGPT Ads & Business Hub Specialist</p>
              <p className="founder-bio">Campaign strategy, audience and intent research, ad messaging, Business Hub profile preparation and practical AI business workflows.</p>
              <a className="button button-orange founder-fiverr-link" href="https://www.fiverr.com/s/lr33KBb" target="_blank" rel="noopener noreferrer">View Rehmat’s Fiverr gig ↗</a>
              <div className="founder-card-foot"><span>STRATEGY · SETUP · REVIEW</span><span>01</span></div>
            </div>
          </article>
          <article className="founder-card founder-card-quinn">
            <div className="founder-photo founder-photo-quinn"><img className="founder-avatar-image" src="/assets/quinn.jpg" alt="Quinn, VezelAI co-founder" width="160" height="160" loading="lazy" decoding="async"/></div>
            <div className="founder-card-content">
              <p className="founder-kicker">CO-FOUNDER · VEZELAI</p>
              <h3>Quinn</h3>
              <p className="founder-role">ChatGPT Ads & Business Hub Specialist</p>
              <p className="founder-bio">ChatGPT Ads planning and setup, Business Hub claiming guidance, Business Agent preparation and customer-facing business knowledge.</p>
              <a className="button button-dark founder-fiverr-link" href="https://www.fiverr.com/s/Dm5WZma" target="_blank" rel="noopener noreferrer">View Quinn’s Fiverr gig ↗</a>
              <div className="founder-card-foot"><span>STRATEGY · SETUP · REVIEW</span><span>02</span></div>
            </div>
          </article>
        </div>
        <div className="team-collaboration">
          <span className="collab-mark">✳</span>
          <div><b>One team, working side by side.</b><p>Both founders collaborate on every project. You get shared expertise, direct communication and a consistent review process—not a hand-off between departments.</p></div>
          <a href="https://www.fiverr.com/s/Dm5WZma" target="_blank" rel="noopener noreferrer">LET’S TALK ABOUT YOUR PROJECT ↗</a>
        </div>
        <div className="team-specialties"><span>CHATGPT ADS</span><span>OPENAI ADS</span><span>BUSINESS HUB</span><span>BUSINESS AGENTS</span><span>BUSINESS PROFILE SETUP</span></div>
      </div>
    </section>

    <section className="new-stat-band">
      <div><strong><AnimatedStat value={1} prefix="$" suffix="B" /></strong><span>ChatGPT Ads annualized revenue run rate reported by OpenAI in August 2026</span></div>
      <div><strong><AnimatedStat value={1.2} suffix="B+" decimals={1} /></strong><span>People using ChatGPT each week, according to OpenAI in October 2026</span></div>
      <div><strong><AnimatedStat value={89} /></strong><span>Countries included in OpenAI&apos;s October 2026 Ads expansion announcement</span></div>
      <p>Figures are attributed to OpenAI announcements: <a href="https://openai.com/index/a-milestone-in-expanding-access-to-ai-with-chatgpt-ads/" target="_blank" rel="noopener noreferrer">Ads revenue update ↗</a> · <a href="https://openai.com/index/chatgpt-ads-expands-26-new-countries/" target="_blank" rel="noopener noreferrer">Ads availability update ↗</a>. These are platform figures, not campaign performance promises.</p>
    </section>



    <section className="new-services section-pad">
      <div className="wrap">
        <div className="section-heading"><div><p className="eyebrow">What we do</p><h2>ChatGPT Ads, Business Hub<br/>and <em>Business Agent setup.</em></h2></div><Link className="text-link" href="/services">View all services ↗</Link></div>
        <div className="new-service-grid">{services.map(s=><article className="new-service-card" key={s.n}><span className="new-service-tag">{s.tag}</span><span className="new-service-number">{s.n}</span><h3>{s.title}</h3><p>{s.text}</p><Link className="text-link" href={s.href}>Explore service details ↗</Link></article>)}</div>
      </div>
    </section>

    <section className="new-fiverr-gigs section-pad"><div className="wrap"><div className="section-heading"><div><p className="eyebrow">Work with VezelAI on Fiverr</p><h2>Choose the service<br/>your business <em>needs.</em></h2></div><p className="fiverr-intro">Need help with ChatGPT Ads or a ChatGPT Business Hub profile? Explore the relevant service, review the scope, and message our team directly on Fiverr before placing an order.</p></div><div className="fiverr-gig-grid"><article><span className="gig-index">01 / PAID AI ADVERTISING</span><p className="eyebrow">ChatGPT Ads · OpenAI Ads</p><h3>Set up ChatGPT Ads and OpenAI Ads campaigns for your business</h3><p>Campaign strategy, audience and intent research, ad copy planning, campaign structure, budget recommendations, conversion tracking assistance and performance reporting.</p><ul><li>Campaign goals and audience research</li><li>Ad messaging and creative planning</li><li>Structure, budget and measurement guidance</li></ul><a className="button button-orange" href="https://www.fiverr.com/s/Dm5WZma" target="_blank" rel="noopener noreferrer">View ChatGPT Ads gig ↗</a></article><article><span className="gig-index">02 / BUSINESS DISCOVERY</span><p className="eyebrow">OpenAI · ChatGPT Business Hub</p><h3>Claim and set up your ChatGPT Business Hub profile</h3><p>Existing listing research, eligibility assessment, claiming assistance, business description, category review, website and contact checks, verification guidance and a final checklist.</p><ul><li>Business listing and eligibility research</li><li>Profile details and description preparation</li><li>Verification guidance and setup checklist</li></ul><a className="button button-dark" href="https://www.fiverr.com/s/Dm5WZma" target="_blank" rel="noopener noreferrer">View Business Hub gig ↗</a></article></div><p className="fiverr-note">Platform access, eligibility, verification and ad approval are controlled by OpenAI. Ad spend is separate from the service fee.</p></div></section>

    <section className="vezelai-review-section section-pad">
      <div className="wrap">
        <div className="section-heading">
          <div><p className="eyebrow">CLIENT FEEDBACK</p><h2>Good work speaks<br/><em>through our clients.</em></h2></div>
          <div className="review-overall"><strong>★★★★★</strong><span>Feedback shared by VezelAI clients</span></div>
        </div>
        <div className="vezelai-review-grid">
          <article className="vezelai-review-card">
            <div className="review-card-top"><span className="review-platform">FIVERR CLIENT REVIEW</span><span className="review-stars" aria-label="5 out of 5 stars">★★★★★</span></div>
            <blockquote>“Outstanding ChatGPT Ads management! Excellent campaign results, smart strategy, and flawless execution. Highly professional with great communication. Truly exceeded my expectations. Highly recommended! I&apos;ll definitely work together again!”</blockquote>
            <div className="review-card-footer"><div className="review-client"><span className="review-client-avatar">R</span><div><b>Rosie</b><span>Pakistan · Fiverr</span></div></div><div className="review-project-meta"><span>RATING</span><b>5.0 / 5</b></div></div>
            <p className="review-source-note">Rosie discovered VezelAI through Fiverr. Review wording preserved from the supplied Fiverr feedback.</p>
          </article>
          <article className="vezelai-review-card">
            <div className="review-card-top"><span className="review-platform">CHATGPT ADS</span><span className="review-stars" aria-label="5 out of 5 stars">★★★★★</span></div>
            <blockquote>“Great experience working with VezelAI. The team understood our business goals and helped structure our ChatGPT Ads campaign with a clear strategy. Communication was excellent, and the entire setup process was smooth and professional.”</blockquote>
            <div className="review-card-footer"><div className="review-client"><span className="review-client-avatar">R</span><div><b>Robert</b><span>United States</span></div></div><div className="review-project-meta"><span>RATING</span><b>5.0 / 5</b></div></div>
          </article>
          <article className="vezelai-review-card">
            <div className="review-card-top"><span className="review-platform">CHATGPT ADS</span><span className="review-stars" aria-label="5 out of 5 stars">★★★★★</span></div>
            <blockquote>“VezelAI provided excellent support with our ChatGPT advertising setup. They understood our restaurant business, helped prepare the campaign, and explained everything clearly. Professional service and great attention to detail.”</blockquote>
            <div className="review-card-footer"><div className="review-client"><span className="review-client-avatar">S</span><div><b>Steak Alley</b><span>United States · Restaurant</span></div></div><div className="review-project-meta"><span>RATING</span><b>5.0 / 5</b></div></div>
          </article>
          <article className="vezelai-review-card">
            <div className="review-card-top"><span className="review-platform">BUSINESS HUB</span><span className="review-stars" aria-label="4.9 out of 5 stars">★★★★★</span></div>
            <blockquote>“VezelAI made our ChatGPT Business Hub setup much easier. They reviewed our business information, guided us through the verification process, and helped prepare our profile professionally. Very responsive and knowledgeable team.”</blockquote>
            <div className="review-card-footer"><div className="review-client"><span className="review-client-avatar">E</span><div><b>Elliot Davidson</b><span>Canada</span></div></div><div className="review-project-meta"><span>RATING</span><b>4.9 / 5</b></div></div>
          </article>
          <article className="vezelai-review-card">
            <div className="review-card-top"><span className="review-platform">BUSINESS HUB</span><span className="review-stars" aria-label="4.7 out of 5 stars">★★★★★</span></div>
            <blockquote>“Really helpful experience with VezelAI. The team guided us through the Business Hub profile setup and explained each important step. Communication was clear, and the overall experience was professional and straightforward.”</blockquote>
            <div className="review-card-footer"><div className="review-client"><span className="review-client-avatar">O</span><div><b>Oliver Bennett</b><span>United Kingdom</span></div></div><div className="review-project-meta"><span>RATING</span><b>4.7 / 5</b></div></div>
          </article>
        </div>
      </div>
    </section>

    <section className="new-feature">
      <div className="wrap new-feature-inner">
        <div><p className="eyebrow">01 / ChatGPT advertising</p><h2>Reach people while they’re <em>exploring decisions.</em></h2><p>From campaign objectives and audience research to ad copy, structure and measurement preparation, get a considered plan for your ChatGPT Ads activity.</p><a className="button button-orange" href="https://www.fiverr.com/s/Dm5WZma" target="_blank" rel="noopener noreferrer">Discuss your Ads campaign with us ↗</a></div>
        <div className="new-feature-panel"><div className="mock-window"><div className="mock-window-top"><i/><i/><i/><span>CAMPAIGN WORKSPACE</span></div><small>CAMPAIGN PLAN / 001</small><h3>From customer intent<br/>to a clear ad message.</h3><div className="mock-row"><span>Objective</span><b>Clicks / Conversions</b></div><div className="mock-row"><span>Audience</span><b>Intent-led research</b></div><div className="mock-row"><span>Creative</span><b>Headline + description</b></div><div className="mock-row"><span>Measurement</span><b>Tracking checklist</b></div></div></div>
      </div>
    </section>

    <section className="new-hub-section section-pad">
      <div className="wrap new-hub-grid">
        <div className="new-hub-art"><div className="hub-ring"></div><div className="hub-profile"><span>BUSINESS PROFILE</span><b>Your business,<br/>clearly represented.</b><i>Details · Products · Insights</i></div><div className="hub-chip">CLAIM → VERIFY → MANAGE</div></div>
        <div><p className="eyebrow">02 / ChatGPT Business Hub</p><h2>Help ChatGPT understand <em>what your business offers.</em></h2><p>Business Hub lets eligible businesses claim and manage a business listing, provide business and product information, and review aggregated insights such as mentions and website clicks. We help prepare the process and check the details before you submit.</p><ul className="new-check-list"><li>Existing listing research</li><li>Eligibility and verification guidance</li><li>Business description and category review</li><li>Website, contact and product information check</li></ul><a className="button button-dark" href="https://www.fiverr.com/s/Dm5WZma" target="_blank" rel="noopener noreferrer">Discuss Business Hub setup with us ↗</a></div>
      </div>
    </section>

    <section className="new-process section-pad"><div className="wrap"><p className="eyebrow">A practical, transparent workflow</p><h2>Clear steps. <em>No false promises.</em></h2><div className="new-process-grid">{[["01","Understand","Review your business, offer, audience and current access."],["02","Research","Check platform availability, eligibility and the current business information."],["03","Prepare","Develop the campaign plan or profile details and required checklist."],["04","Review","Check the setup against the agreed scope before you submit or launch."],["05","Report","Receive a clear summary, open items and recommended next steps."]].map(([n,t,d])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>

    <section className="new-home-portfolio"><div className="wrap new-home-portfolio-inner"><div><p className="eyebrow">Selected work / Portfolio</p><h2>See how the <em>campaign workflow</em> comes together.</h2><p>Explore a structured ChatGPT Ads campaign setup and conversion-tracking workflow demonstration, alongside a Business Hub and agent setup workflow demonstration.</p><Link className="text-link" href="/portfolio">Explore portfolio ↗</Link></div><div className="new-home-portfolio-card"><span>PROJECT / 001</span><b>CHATGPT<br/>ADS</b><small>OBJECTIVES · AUDIENCE · CREATIVE · TRACKING</small></div></div></section>

    <section className="new-insights section-pad"><div className="wrap"><div className="section-heading"><div><p className="eyebrow">Insights & practical guides</p><h2>Useful answers for<br/><em>what comes next.</em></h2></div><Link className="text-link" href="/insights">Explore all insights ↗</Link></div><div className="new-insight-grid">{insights.slice(0,3).map(([cat,title,desc],i)=><article key={title}><span>{cat} · 0{i+1}</span><h3>{title}</h3><p>{desc}</p><Link href="/insights">Read the guide ↗</Link></article>)}</div></div></section>

    <section className="new-about-strip"><div className="wrap"><div><p className="eyebrow">THE VezelAI APPROACH</p><h2>Specialist platform support, <em>built around your business.</em></h2></div><p>VezelAI brings together two specialist services: ChatGPT Ads campaign support and ChatGPT Business Hub setup. We also help prepare Business Agents where the feature is available and included in the agreed scope. Founded by Rehmat Ali and Quinn, we work as one team with clear communication, careful preparation and honest expectations—not guaranteed approvals or campaign results.</p><Link className="text-link" href="/about">More about VezelAI ↗</Link></div></section>

    <section className="new-faq section-pad"><div className="wrap faq-layout"><div><p className="eyebrow">Before you get started</p><h2>Questions worth<br/>asking first.</h2></div><div className="faq-list">
      <details><summary><h2>Can you guarantee ChatGPT Ads approval or campaign results?</h2></summary><p>No. Platform access, ad review, delivery, performance and business verification are controlled by the relevant platform. we can help with preparation, strategy and setup within the access available, but cannot guarantee approval, reach, clicks, leads or sales.</p></details>
      <details><summary><h2>Can you claim any business in ChatGPT Business Hub?</h2></summary><p>No. The business must be eligible and you must own it or be authorized to represent it. OpenAI determines the verification methods and final approval. we can research the listing and guide the preparation process.</p></details>
      <details><summary><h2>Is ChatGPT Ads available in Pakistan?</h2></summary><p>OpenAI announced an expansion to Pakistan on October 21, 2026. Access may depend on the advertiser account, purchasing route and platform availability. We confirm the current options before planning a campaign.</p></details>
      <details><summary><h2>Do I need a website for Business Hub?</h2></summary><p>Requirements vary by business type and verification route. A website can help establish business identity and is required for some features. We check the current OpenAI requirements for your business rather than assuming one rule applies to everyone.</p></details>
      <details><summary><h2>Can you help configure a Business Agent?</h2></summary><p>Business Agent preparation and configuration can be discussed where the feature is available in your account and the agreed scope includes it. You review and approve the final configuration.</p></details>
    </div></div></section>

    <section className="new-final-cta"><div className="wrap"><p className="eyebrow">Have a project in mind?</p><h2>Let’s prepare your business for <em>what’s next.</em></h2><p>Looking for a team for ChatGPT Ads campaign setup or ChatGPT Business Hub profile support? Tell us about your business, market and goals. Message us on Fiverr so both founders can review your requirements and check eligibility before you order.</p><div className="new-final-actions"><a className="button button-dark" href="https://www.fiverr.com/s/Dm5WZma" target="_blank" rel="noopener noreferrer">ChatGPT Ads gig ↗</a><a className="button button-outline" href="https://www.fiverr.com/s/Dm5WZma" target="_blank" rel="noopener noreferrer">Business Hub gig ↗</a></div><small>Independent service provider. Not affiliated with or endorsed by OpenAI.</small></div></section>
  </div>;
}