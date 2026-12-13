"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { industryGuides, industryCategories } from "@/lib/industry-guides";
import "./industries.css";

export default function IndustriesPage() {
  const [active, setActive] = useState("All industries");
  const [query, setQuery] = useState("");
  const categories = ["All industries", ...industryCategories];
  const visible = useMemo(() => industryGuides.filter((item) => {
    const matchesCategory = active === "All industries" || item.category === active;
    const text = (item.name + " " + item.keyword + " " + item.category).toLowerCase();
    return matchesCategory && text.includes(query.toLowerCase());
  }), [active, query]);

  return <main className="industry-library">
    <section className="industry-hero">
      <div className="industry-shell">
        <p className="industry-kicker">REHMAT ADS / INDUSTRY PLAYBOOKS</p>
        <h1>Practical ChatGPT Ads & Business Hub guides, built around your industry.</h1>
        <p className="industry-hero-copy">Explore what your business should know before investing in conversational advertising or preparing its business presence. Clear advice, realistic examples and no guaranteed-ranking promises.</p>
        <div className="industry-hero-meta"><span>23 industry playbooks</span><span>Buyer-focused guidance</span><span>Updated as platform policies evolve</span></div>
        <a className="industry-hero-link" href="#explore-industries">Explore industries <span>↓</span></a>
      </div>
      <div className="industry-orbit industry-orbit-one" /><div className="industry-orbit industry-orbit-two" />
    </section>

    <section className="industry-featured industry-shell">
      <div className="industry-featured-label"><span>EDITOR&apos;S PICK</span><span>01 / FEATURED GUIDE</span></div>
      <div className="industry-featured-content">
        <div><p className="industry-kicker">FASHION & RETAIL · FOOTWEAR</p><h2>Could ChatGPT Ads fit your shoe brand?</h2><p>From product details and customer intent to landing-page readiness and campaign measurement, understand the preparation behind a smarter footwear campaign.</p><Link href="/industries/footwear">Read the footwear playbook <span>↗</span></Link></div>
        <div className="industry-featured-art" aria-hidden="true"><div className="industry-art-ring" /><div className="industry-art-shoe">↗</div><span>THE<br/>BUYER<br/>JOURNEY</span></div>
      </div>
    </section>

    <section className="industry-directory industry-shell" id="explore-industries">
      <div className="industry-section-heading"><div><p className="industry-kicker">FIND YOUR CATEGORY</p><h2>Explore by industry</h2><p>Choose the business type closest to yours. Each guide covers its own customer questions, content needs and campaign considerations.</p></div><span className="industry-count">{visible.length.toString().padStart(2,"0")} GUIDES</span></div>
      <label className="industry-search"><span>⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search an industry, product or service..." aria-label="Search industries" /></label>
      <div className="industry-filters" role="group" aria-label="Filter industries">{categories.map((category) => <button key={category} type="button" className={active === category ? "is-active" : ""} onClick={() => setActive(category)}>{category}</button>)}</div>
      <div className="industry-card-grid">{visible.map((item, index) => <Link className="industry-card" href={"/industries/" + item.slug} key={item.slug}>
        <div className="industry-card-top"><span>{item.category}</span><span>{String(index + 1).padStart(2,"0")}</span></div>
        <h3>{item.name}</h3><p>{item.intro}</p><div className="industry-card-bottom"><span>Explore playbook</span><b>↗</b></div>
      </Link>)}</div>
      {visible.length === 0 && <div className="industry-empty">No matching guide yet. Try another search or category.</div>}
    </section>

    <section className="industry-method">
      <div className="industry-shell industry-method-inner"><div><p className="industry-kicker">A CLEARER WAY TO GET STARTED</p><h2>Useful information first. A practical next step when you&apos;re ready.</h2></div><div><p>Every business is different. These guides help you understand the questions to ask, the information to prepare and the limitations to check before you launch.</p><Link href="/chatgpt-ads">Explore ChatGPT Ads support ↗</Link><Link href="/business-hub">Explore Business Hub support ↗</Link></div></div>
    </section>
    <section className="industry-disclaimer industry-shell"><p>Platform eligibility, available features and supported markets can change. A guide is educational, not confirmation that a particular business or product is approved to advertise. Always check the current <a href="https://openai.com/policies/ad-policies/" target="_blank" rel="noreferrer">OpenAI advertising policies</a> and <a href="https://help.openai.com/en/articles/20001047-ads-and-privacy-controls" target="_blank" rel="noreferrer">official availability information</a>.</p></section>
  </main>;
}
