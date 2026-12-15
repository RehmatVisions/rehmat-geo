const intents = [
  {
    id: "about",
    category: "about",
    questions: ["what is vezelai", "who are vezelai founders", "tell me about rehmat ali and quinn", "who runs vezelai"],
    keywords: ["vezelai", "founders", "rehmat ali", "quinn", "agency"],
    answer: "VezelAI is an independent specialist agency founded by Rehmat Ali and Quinn as equal partners, focused on ChatGPT Ads and ChatGPT Business Hub. Both founders work together on ChatGPT Ads and ChatGPT Business Hub services. The agency operates remotely from Pakistan and serves clients internationally. VezelAI is not affiliated with or endorsed by OpenAI."
  },
  {
    id: "founders",
    category: "about",
    questions: ["who is rehmat ali", "who is quinn", "what are the roles of the founders"],
    keywords: ["rehmat", "quinn", "cofounder", "co founder", "partner"],
    answer: "Rehmat Ali and Quinn are the two co-founders and equal partners of VezelAI. Both specialize in ChatGPT Ads campaign support and ChatGPT Business Hub setup. The public service links currently available are Fiverr gig links, not independently verified personal profile URLs."
  },
  {
    id: "fiverr",
    category: "contact",
    questions: ["share the fiverr links", "where can i hire rehmat or quinn", "what are your fiverr gigs"],
    keywords: ["fiverr", "gig", "hire", "profile link", "service link"],
    answer: "VezelAI's available Fiverr service links are: Rehmat's ChatGPT Ads gig https://www.fiverr.com/s/lr33KBb ; Quinn's Fiverr service https://www.fiverr.com/s/Dm5WZma ; ChatGPT Business Hub gig https://www.fiverr.com/s/lr33KWb . These are service/gig links. We do not currently have verified separate personal profile URLs to share."
  },
  {
    id: "ads",
    category: "ads",
    questions: ["what are chatgpt ads", "can you set up chatgpt ads", "what does your advertising service include"],
    keywords: ["chatgpt ads", "openai ads", "campaign setup", "advertising"],
    answer: "Our ChatGPT Ads service can include campaign strategy, objective planning, audience and intent research, competitor review, ad messaging, campaign structure, budget recommendations, conversion-tracking guidance and reporting preparation. Hands-on setup depends on the advertiser account access and platform options available. We do not guarantee ad approval or performance. Fiverr service: https://www.fiverr.com/s/lr33KBb"
  },
  {
    id: "hub",
    category: "business hub",
    questions: ["what is chatgpt business hub", "can you claim my business hub profile", "what does business hub setup include"],
    keywords: ["business hub", "claim business", "business listing", "profile setup"],
    answer: "Our ChatGPT Business Hub service includes existing listing research, eligibility checks, business description and category preparation, website and contact information review, DNS TXT verification guidance when offered, and a final checklist. The owner or authorized representative completes identity and ownership verification. Fiverr service: https://www.fiverr.com/s/lr33KWb"
  },
  {
    id: "agent",
    category: "business agents",
    questions: ["can you set up a chatgpt business agent", "what is a business agent", "do you configure business agents"],
    keywords: ["business agent", "agent setup", "agent configuration"],
    answer: "We can help prepare a ChatGPT Business Agent where the feature is available in the client's account and included in the agreed scope. This may involve organizing approved business information, defining the agent's purpose, preparing customer FAQs and setting clear response boundaries. Feature availability and final capabilities depend on the platform and client account."
  },
  {
    id: "reviews",
    category: "reviews",
    questions: ["what customer reviews do you have", "show me your genuine fiverr reviews", "what is your rating"],
    keywords: ["review", "rating", "testimonial", "rosie", "feedback"],
    answer: "One published Fiverr review is currently confirmed in our business records: Rosie, Pakistan, 5 stars, for a 3-day ChatGPT Ads engagement. Her review praises the campaign management, strategy, execution and communication. We do not have verified current overall seller ratings or total review counts for both founders. Sarah Mitchell, James Wilson, Emily Carter and Daniel Brooks are draft testimonial examples only, not confirmed published customer reviews."
  },
  {
    id: "experience",
    category: "about",
    questions: ["how much experience do you have", "what are your qualifications", "how many campaigns have you managed"],
    keywords: ["experience", "years", "qualification", "campaign count", "certification"],
    answer: "VezelAI's verified specialization is ChatGPT Ads and ChatGPT Business Hub support. We do not publish a verified number of years of experience, campaign count, approvals or platform certifications for either founder, so we will not invent those figures. Ask us about the exact deliverables relevant to your business."
  },
  {
    id: "whyhire",
    category: "services",
    questions: ["why should i hire vezelai", "why not do it myself", "what value do you provide"],
    keywords: ["why hire", "benefit", "do it myself", "value", "expert help"],
    answer: "A business owner may be able to complete platform setup independently. Hiring VezelAI is useful when you want specialist help with research, campaign or profile preparation, business information review, tracking guidance, verification instructions and final checks. Our value is practical support and reduced setup effort—not privileged platform access or guaranteed outcomes."
  },
  {
    id: "fiverr-purpose",
    category: "services",
    questions: ["why do you offer services on fiverr", "why use fiverr"],
    keywords: ["purpose", "marketplace", "fiverr"],
    answer: "Fiverr gives customers a familiar marketplace to discover defined VezelAI services, review the scope and contact our team before ordering. It is one channel through which we deliver specialist ChatGPT Ads and Business Hub support."
  },
  {
    id: "eligibility",
    category: "policies",
    questions: ["am i eligible for chatgpt ads", "can every business claim business hub", "is approval guaranteed"],
    keywords: ["eligibility", "approval", "verification", "country", "guarantee"],
    answer: "Eligibility, feature access, verification methods and advertising approval depend on OpenAI's current rules, business type, market and account. The business owner or authorized representative may need to complete account verification directly. VezelAI cannot guarantee approval, rankings, recommendations, leads, sales or campaign results."
  },
  {
    id: "pricing",
    category: "pricing",
    questions: ["how much do your services cost", "what are your prices", "what packages do you offer"],
    keywords: ["price", "pricing", "cost", "package", "fee"],
    answer: "Current package prices, delivery times and revisions are displayed on the relevant Fiverr gig pages and may change. ChatGPT Ads: https://www.fiverr.com/s/lr33KBb . Business Hub: https://www.fiverr.com/s/lr33KWb . Quinn's Fiverr service: https://www.fiverr.com/s/Dm5WZma ."
  },
  {
    id: "process",
    category: "services",
    questions: ["how do i get started", "what is your process", "what information do you need"],
    keywords: ["start", "process", "requirements", "website", "business details"],
    answer: "To get started, share your business website, business type, target market and the service you need. We review your requirements, clarify platform access and eligibility questions, agree on deliverables and direct you to the relevant Fiverr service. Never send passwords, OTPs or identity documents in chat."
  },
  {
    id: "location",
    category: "about",
    questions: ["where are you based", "do you work internationally"],
    keywords: ["location", "lahore", "pakistan", "worldwide", "remote"],
    answer: "VezelAI operates remotely from Pakistan and serves clients internationally. The founders are Rehmat Ali and Quinn."
  }
];

const synonymMap = [
  [/\b(open ai|openai)\b/g, "openai"],
  [/\b(ads|advertisements|advertising|sponsored ads)\b/g, "ads"],
  [/\b(biz|company|brand|organization|organisation)\b/g, "business"],
  [/\b(profile|listing|presence)\b/g, "listing"],
  [/\b(set up|setup|configure|configuration)\b/g, "setup"],
  [/\b(cost|fee|how much|price)\b/g, "pricing"],
  [/\b(verify|verification|verified)\b/g, "verification"]
];

export function normalizeMessage(value = "") {
  let text = value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
  text = text.replace(/https?:\/\/\S+/g, " ").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  synonymMap.forEach(([pattern, replacement]) => { text = text.replace(pattern, replacement); });
  return text;
}

export function findKnowledgeAnswer(message, previousIntent) {
  const normalized = normalizeMessage(message);
  if (!normalized) return {
    answer: "Ask us about VezelAI's founders, Fiverr services, ChatGPT Ads, Business Hub, Business Agents or verified customer feedback.",
    intent: null, confidence: 0, link: "https://www.fiverr.com/s/lr33KBb"
  };
  const words = normalized.split(" ").filter(word => word.length > 2 && !["the","and","for","can","you","what","how","does","with","are","is","my","your","to","do"].includes(word));
  let best = null;
  let bestScore = 0;
  for (const intent of intents) {
    let score = 0;
    for (const phrase of intent.questions) {
      const candidate = normalizeMessage(phrase);
      if (normalized === candidate) score += 12;
      else if (normalized.includes(candidate) || candidate.includes(normalized)) score += 7;
    }
    for (const keyword of intent.keywords) {
      const candidate = normalizeMessage(keyword);
      if (candidate.includes(" ")) { if (normalized.includes(candidate)) score += 5; }
      else if (words.includes(candidate)) score += 2;
    }
    const overlap = words.filter(word => intent.keywords.some(keyword => normalizeMessage(keyword).split(" ").includes(word))).length;
    score += overlap * 0.65;
    if (previousIntent === intent.id && words.length <= 5) score += 1.5;
    if (score > bestScore) { bestScore = score; best = intent; }
  }
  if ((!best || bestScore < 2.5) && previousIntent && ["tell me more","more details","explain more","what else","can you explain","give me more information"].includes(normalized)) {
    const context = intents.find(item => item.id === previousIntent);
    if (context) return {answer: context.answer, intent: context.id, confidence: 0.55, category: context.category};
  }
  if (!best || bestScore < 2.5) return {
    answer: "I don't have a verified answer for that specific question yet. I can explain VezelAI's founders, Fiverr services, ChatGPT Ads, Business Hub, Business Agents, verified reviews and project process. For a human response, contact our team through Fiverr.",
    intent: null, confidence: 0, link: "https://www.fiverr.com/s/lr33KBb",
    suggestions: ["Who founded VezelAI?","What services do you offer?","What genuine customer reviews do you have?"]
  };
  return {answer: best.answer, intent: best.id, confidence: Math.min(0.99, bestScore / 12), category: best.category, link: best.link};
}

export const suggestedQuestions = [
  "Who founded VezelAI?",
  "What services do you offer?",
  "Can you set up ChatGPT Ads?",
  "What is ChatGPT Business Hub?",
  "What genuine customer reviews do you have?",
  "How can I hire your team?"
];

export const welcomeMessage = "Welcome to VezelAI. We’re Rehmat Ali and Quinn’s specialist agency for ChatGPT Ads and ChatGPT Business Hub. What would you like to know?";
