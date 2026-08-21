export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: string;
  coverImage: string;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "ai-marketing-strategy-for-modern-brands",
    title: "How Modern Brands Can Build an AI Marketing Strategy That Actually Works",
    excerpt: "A practical look at moving beyond tool experiments and building an AI marketing plan connected to business outcomes.",
    category: "AI Strategy",
    date: "June 18, 2026",
    readingTime: "6 min read",
    coverImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
    content: [
      "AI marketing becomes valuable when it supports a clear strategy. Many teams start with tools, but the better starting point is the business goal: better leads, stronger retention, faster content production, or sharper campaign decisions.",
      "A practical AI marketing strategy starts with a current-state audit. Look at your audience, channels, content rhythm, funnel performance, and team capacity. From there, identify where AI can reduce friction or reveal better decisions.",
      "The strongest brands use AI to improve human judgment, not replace it. Research, segmentation, ideation, personalization, and reporting can all become faster, while creative direction and brand trust remain carefully guided.",
      "The result should be a roadmap your team can actually use: priority use cases, approved tools, workflow changes, success metrics, and a review rhythm for continuous improvement."
    ]
  },
  {
    slug: "automation-for-small-business-growth",
    title: "Marketing Automation Ideas Small Businesses Can Start With",
    excerpt: "Simple automation workflows that help small teams follow up faster, nurture leads, and stay consistent.",
    category: "Automation",
    date: "June 10, 2026",
    readingTime: "5 min read",
    coverImage: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1400&q=80",
    content: [
      "Small businesses do not need complex automation to benefit from better systems. The first wins usually come from inquiry follow-up, lead capture, onboarding, and content distribution.",
      "Start by mapping what happens when someone discovers your brand, fills a form, downloads a resource, books a call, or becomes a client. Any repeated step is a candidate for a more reliable workflow.",
      "Good automation still feels personal. Use it to send the right message at the right time, organize your pipeline, and keep promises that are easy to forget during busy weeks.",
      "Once the basics are working, review performance monthly. Small improvements to subject lines, timing, segmentation, and calls to action can compound into meaningful growth."
    ]
  },
  {
    slug: "content-strategy-with-ai",
    title: "Using AI to Build a Content Strategy Without Losing Your Brand Voice",
    excerpt: "AI can speed up content planning, but the best systems still protect voice, clarity, and audience relevance.",
    category: "Content Systems",
    date: "May 28, 2026",
    readingTime: "7 min read",
    coverImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80",
    content: [
      "AI is excellent at helping teams generate angles, organize ideas, and repurpose content. The challenge is making sure the output still sounds like your brand and serves your audience.",
      "A strong AI-assisted content system starts with content pillars. Define the themes your brand wants to be known for, then build prompts and workflows around those pillars.",
      "Editorial standards matter. AI can draft, summarize, and adapt, but human review should check accuracy, tone, insight, and usefulness. This is how you avoid generic content at scale.",
      "When used well, AI helps a brand become more consistent. It gives teams a structure for planning and production, while leaving room for real perspective."
    ]
  },
  {
    slug: "ethical-ai-marketing",
    title: "Ethical AI Marketing: Trust Is Still the Strongest Conversion Tool",
    excerpt: "Responsible AI use is not just a compliance topic. It is part of how modern brands earn long-term trust.",
    category: "Responsible AI",
    date: "May 16, 2026",
    readingTime: "4 min read",
    coverImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80",
    content: [
      "AI makes it easier to personalize, automate, and scale communication. That power should be matched with clear standards for accuracy, transparency, and respect for the audience.",
      "Responsible AI marketing means checking facts, avoiding manipulative personalization, protecting customer data, and making sure automated messages do not pretend to be something they are not.",
      "Trust is a growth asset. Brands that use AI carefully can move faster while still building credibility with the people they want to serve.",
      "The best internal rule is simple: use AI to make marketing more useful, not more intrusive."
    ]
  },
  {
    slug: "ai-tools-for-consultants",
    title: "The AI Productivity Stack Every Consultant Should Consider",
    excerpt: "A lean approach to choosing AI tools for research, content, client delivery, and knowledge management.",
    category: "AI Tools",
    date: "April 30, 2026",
    readingTime: "6 min read",
    coverImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1400&q=80",
    content: [
      "Consultants need tools that improve thinking, delivery, and client communication. A useful AI stack does not have to be large; it has to match the work.",
      "Start with four categories: research and synthesis, writing and content, operations and automation, and client-facing deliverables. Then choose tools based on repeated tasks, not trends.",
      "The biggest productivity gain often comes from reusable prompts and workflows. When your process is clear, AI becomes a reliable assistant rather than a distracting experiment.",
      "Review your stack regularly. If a tool does not save time, improve quality, or support revenue-generating work, it probably does not need to stay."
    ]
  },
  {
    slug: "ai-lead-generation",
    title: "AI Lead Generation Is Better When It Starts With Better Positioning",
    excerpt: "Before adding more automation, make sure your offer, audience, and message are clear enough to convert.",
    category: "Growth",
    date: "April 12, 2026",
    readingTime: "5 min read",
    coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    content: [
      "AI can help with research, targeting, personalization, and follow-up, but weak positioning will still weaken the funnel. Lead generation works best when your audience immediately understands why your offer matters.",
      "Before building a complex system, review your value proposition, page messaging, lead magnet, and call to action. The clearer these pieces are, the more useful AI becomes.",
      "AI can then support testing and refinement. It can help generate message variations, identify audience concerns, and organize insights from sales calls or inquiries.",
      "Better lead generation is rarely about more volume alone. It is about attracting the right people and giving them a clear next step."
    ]
  }
];

export const categories = ["All", ...Array.from(new Set(blogPosts.map((post) => post.category)))];

export function getPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
