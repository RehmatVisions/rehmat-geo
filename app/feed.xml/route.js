const SITE_URL = "https://www.vezelai.online";

const items = [
  {
    title: "What businesses should prepare before launching ChatGPT Ads",
    description: "A campaign brief is more than a budget and a headline. Define the business outcome, customer, offer and evidence that will show whether the campaign is working.",
    anchor: "insight-1"
  },
  {
    title: "What claiming a business in ChatGPT actually changes",
    description: "Claiming is about managing business information and accessing available insights—not buying a ranking or guaranteeing a recommendation.",
    anchor: "insight-2"
  },
  {
    title: "How to write ad copy for conversational discovery",
    description: "Good ad copy begins with the customer's decision, not a list of superlatives. Explain what is offered, who it is for and why it may fit.",
    anchor: "insight-3"
  },
  {
    title: "Business Hub eligibility: what to check before you apply",
    description: "Eligibility is not identical for every business. Business type, country, existing listing and verification options can affect the route.",
    anchor: "insight-4"
  },
  {
    title: "What should a ChatGPT Ads campaign report include?",
    description: "A useful report explains what happened, what was measured and what cannot be concluded from the available data.",
    anchor: "insight-5"
  },
  {
    title: "What to prepare before configuring a Business Agent",
    description: "A useful agent configuration starts with accurate business knowledge, a clear purpose and boundaries for what the agent should not claim or do.",
    anchor: "insight-6"
  }
];

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const entries = items.map((item) => {
    const url = `${SITE_URL}/insights#${item.anchor}`;
    return `<item>
      <title>${escapeXml(item.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(item.description)}</description>
    </item>`;
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>VezelAI Insights</title>
    <link>${SITE_URL}/insights</link>
    <description>Practical guides about ChatGPT Ads, Business Hub setup, campaign planning and Business Agent preparation.</description>
    <language>en</language>
    ${entries}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400"
    }
  });
}
