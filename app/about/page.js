import Link from "next/link";
import PageIntro from "@/components/PageIntro";

export const metadata = {
  title: "VezelAI Founders | Rehmat Ali & Quinn, ChatGPT Ads Specialists",
  description: "Meet Rehmat Ali and Quinn, co-founders of VezelAI. The team provides ChatGPT Ads campaign setup, OpenAI advertising support, ChatGPT Business Hub profile claiming and Business Agent preparation for businesses worldwide.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About VezelAI | ChatGPT Ads & Business Hub Specialists",
    description: "Learn what VezelAI does, how our founders work, and how we support businesses with ChatGPT Ads, Business Hub and Business Agent preparation.",
    url: "/about"
  }
};

export default function About() {
  return <>
    <PageIntro
      eyebrow="ABOUT VEZELAI"
      title="A specialist team helping businesses move confidently into ChatGPT."
      description="VezelAI is an independent digital services team founded by Rehmat Ali and Quinn. We help businesses understand, prepare for and work with emerging ChatGPT business tools—without confusing promises or unnecessary complexity."
    />
    <section className="new-about-profile wrap">
      <div className="new-about-photo new-about-founders">
        <div className="about-founder-portrait">
          <img src="/assets/rehmat.jpg" alt="Rehmat Ali, co-founder of VezelAI" width="480" height="480" />
          <span>Rehmat Ali · Co-founder</span>
          <a className="button button-orange" href="https://www.fiverr.com/s/lr33KBb" target="_blank" rel="noopener noreferrer">View Rehmat’s Fiverr gig ↗</a>
        </div>
        <div className="about-founder-portrait">
          <img src="/assets/quinn.jpg" alt="Quinn, co-founder of VezelAI" width="480" height="480" />
          <span>Quinn · Co-founder</span>
        </div>
      </div>
      <div>
        <p className="eyebrow">WHO WE ARE</p>
        <h2>Two founders, one hands-on team—and a clear focus.</h2>
        <p>VezelAI was built around a simple idea: as people increasingly use conversational AI to research products, services and local businesses, companies need clear, accurate information and a thoughtful way to approach the new tools appearing around ChatGPT.</p>
        <p>We bring together complementary skills across campaign planning, business profile preparation, customer-focused messaging and practical AI workflows. We work as co-founders, not as a large agency with layers of account managers. Clients communicate directly with the people handling the work.</p>
        <p>Our work is remote-first and supports businesses internationally. VezelAI is based in Lahore, Pakistan, and works with clients across different markets. Every project begins by understanding the business, its customers, its current platform access and the outcome it actually needs.</p>
      </div>
    </section>

    <section className="new-about-values">
      <div className="wrap">
        <article><b>01</b><h3>ChatGPT Ads strategy and setup</h3><p>We help businesses prepare for ChatGPT advertising with campaign objectives, audience and intent research, messaging direction, campaign structure, budget considerations and measurement planning. We can assist with setup and review within the access and features available to the client. Ad approval, delivery and results remain controlled by the platform and market conditions.</p></article>
        <article><b>02</b><h3>ChatGPT Business Hub profiles</h3><p>We research existing business listings, review eligibility signals, help prepare accurate descriptions and business details, and guide owners through claiming and verification steps. We also review categories, websites, contact details and product information so the profile is consistent and useful. The business owner remains responsible for identity checks and final platform approval.</p></article>
        <article><b>03</b><h3>Business Agent preparation</h3><p>Where the feature is available in the client’s account and included in the agreed scope, we help organize business knowledge, define the agent’s purpose, prepare useful instructions and set sensible response boundaries. The aim is to make customer-facing information clearer—not to imply that an agent can replace every human interaction.</p></article>
      </div>
    </section>

    <section className="wrap new-about-profile about-how-we-work">
      <div>
        <p className="eyebrow">HOW WE WORK</p>
        <h2>Careful preparation. Clear communication. No inflated promises.</h2>
        <p>First, we listen. We ask what the business offers, who it serves, what has already been set up and what access is available. Then we check the relevant platform requirements and agree on a realistic scope before work begins.</p>
        <p>During delivery, we keep the client informed, explain decisions in plain language and flag anything that depends on platform approval or account eligibility. At handover, the client receives a clear summary of what was prepared, what was completed and what still needs their own action.</p>
        <p>We do not sell guaranteed rankings, recommendations, ad approvals, leads or sales. We focus on work we can actually control: research, preparation, configuration guidance, messaging, quality checks and transparent reporting.</p>
      </div>
      <div>
        <p className="eyebrow">OUR PRINCIPLES</p>
        <h2>Trust is part of the service.</h2>
        <p><strong>Evidence before claims.</strong> We distinguish confirmed platform features from assumptions and check current requirements before advising.</p>
        <p><strong>Client account safety.</strong> Clients retain control of passwords, one-time codes, identity documents and sensitive verification steps.</p>
        <p><strong>Scope before delivery.</strong> Deliverables, access needs, timelines and exclusions are discussed before an order starts.</p>
        <p><strong>Human communication.</strong> We explain technical steps in straightforward language and stay available through the agreed project channel.</p>
      </div>
    </section>

    <section className="new-final-cta">
      <div className="wrap">
        <p className="eyebrow">LET’S TALK ABOUT YOUR BUSINESS</p>
        <h2>Need help with ChatGPT Ads or Business Hub?</h2>
        <p>Tell us what your business does, what you want to achieve and where you are in the setup process. Rehmat and Quinn will review the requirements and help you identify a sensible next step.</p>
        <div className="new-final-actions">
          <a className="button button-dark" href="https://www.fiverr.com/s/Dm5WZma" target="_blank" rel="noopener noreferrer">ChatGPT Ads support ↗</a>
          <a className="button button-outline" href="https://www.fiverr.com/s/Dm5WZma" target="_blank" rel="noopener noreferrer">Business Hub support ↗</a>
        </div>
      </div>
    </section>
  </>;
}
