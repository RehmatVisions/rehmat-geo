export default function PageIntro({eyebrow,title,description}) {
  const subject = `${eyebrow || ""} ${title || ""}`.toLowerCase();
  const image = subject.includes("business hub") || subject.includes("business profile")
    ? "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85"
    : subject.includes("ads") || subject.includes("advert")
    ? "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85"
    : subject.includes("about") || subject.includes("rehmat")
    ? "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85"
    : subject.includes("portfolio") || subject.includes("work")
    ? "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85"
    : "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85";
  return <section className="page-intro premium-page-intro">
    <div className="page-intro-copy">
      <p className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</p>
      <h1>{title}</h1>
      <p className="intro-copy">{description}</p>
      <div className="page-intro-note"><span>REHMAT GEO</span><i /> <span>INDEPENDENT SPECIALIST</span></div>
    </div>
    <div className="page-intro-visual" style={{backgroundImage:`linear-gradient(180deg,rgba(20,19,17,.02),rgba(20,19,17,.52)),url("${image}")`}}>
      <span className="page-visual-index">FIELD NOTES / 01</span>
      <div className="page-visual-caption"><small>STRATEGY · CLARITY · EXECUTION</small><b>Make every<br/>business detail<br/><em>count.</em></b></div>
      <span className="page-visual-mark">RG.</span>
    </div>
  </section>;
}