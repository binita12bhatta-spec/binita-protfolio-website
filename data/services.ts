export type Service = {
  slug: string;
  title: string;
  icon: string;
  summary: string;
  description: string;
  hero: string;
  deliverables: string[];
  benefits: string[];
  idealFor: string[];
  process: string[];
  faqs: { question: string; answer: string }[];
};

export const services: Service[] = [
  {
    slug: "ai-marketing-strategy",
    title: "AI Marketing Strategy",
    icon: "BrainCircuit",
    summary: "A clear AI-driven marketing roadmap built around your goals, audience, channels, and growth opportunities.",
    hero: "Turn scattered ideas and tools into a focused marketing system that supports real business growth.",
    description:
      "This service helps founders and teams understand where AI can improve marketing performance without losing strategic focus. Binita audits your current marketing, maps high-impact AI opportunities, and builds a practical roadmap for smarter campaigns, content, and customer journeys.",
    deliverables: [
      "Marketing audit and opportunity review",
      "AI use-case mapping for your brand",
      "Channel and content strategy recommendations",
      "Campaign planning direction",
      "Practical 30-60-90 day action roadmap"
    ],
    benefits: [
      "Know exactly where AI belongs in your marketing",
      "Reduce tool overwhelm and focus on business outcomes",
      "Improve consistency across campaigns and channels",
      "Build a strategy that your team can actually execute"
    ],
    idealFor: [
      "Growing businesses exploring AI marketing",
      "Founders who need strategic clarity",
      "Teams with scattered tools and disconnected campaigns"
    ],
    process: ["Discovery session", "Current-state audit", "AI opportunity mapping", "Strategy roadmap and handoff"],
    faqs: [
      {
        question: "Do I need existing AI tools before starting?",
        answer: "No. The strategy begins with your goals and current marketing system, then identifies tools only where they add value."
      },
      {
        question: "Is this suitable for small businesses?",
        answer: "Yes. The roadmap can be tailored for lean teams, founders, and small businesses that need practical execution."
      },
      {
        question: "Will this replace my current marketing plan?",
        answer: "It can refine, upgrade, or rebuild your plan depending on what is already working."
      },
      {
        question: "How quickly can we start implementing?",
        answer: "Most clients leave with clear priority actions they can begin within the first week."
      }
    ]
  },
  {
    slug: "marketing-automation-consulting",
    title: "Marketing Automation Consulting",
    icon: "Workflow",
    summary: "Design automated workflows for lead nurturing, follow-up, segmentation, and repeatable marketing operations.",
    hero: "Create smoother customer journeys with automation that feels thoughtful, timely, and human.",
    description:
      "Binita helps you identify repetitive marketing tasks, structure customer journeys, and plan automation workflows that save time while improving conversion. The focus is on sensible systems that support relationships, not robotic communication.",
    deliverables: [
      "Customer journey and workflow mapping",
      "Lead nurturing logic",
      "Automation tool recommendations",
      "Email and follow-up sequence planning",
      "Process improvement documentation"
    ],
    benefits: [
      "Spend less time on repetitive follow-up",
      "Create more consistent lead nurturing",
      "Improve handoffs between marketing and sales",
      "Build scalable systems before growth becomes messy"
    ],
    idealFor: ["Service businesses", "Consultants and coaches", "Teams managing inbound leads manually"],
    process: ["Workflow discovery", "Journey design", "Automation plan", "Optimization recommendations"],
    faqs: [
      {
        question: "Can you work with my existing tools?",
        answer: "Yes. Recommendations can be based on your current CRM, email platform, forms, and campaign tools."
      },
      {
        question: "Do you implement the automation?",
        answer: "This can be structured as planning, setup support, or implementation guidance depending on your needs."
      },
      {
        question: "Will automation make my brand feel less personal?",
        answer: "No. The goal is to automate timing and structure while keeping the message relevant and human."
      },
      {
        question: "What workflows are best to automate first?",
        answer: "Lead capture, inquiry follow-up, onboarding, re-engagement, and content distribution are common starting points."
      }
    ]
  },
  {
    slug: "ai-content-planning",
    title: "AI Content Planning & Workflow Design",
    icon: "PenTool",
    summary: "Build content calendars, prompt systems, and editorial workflows that make content production smarter.",
    hero: "Create more strategic content with AI-assisted workflows built for consistency, quality, and speed.",
    description:
      "This service organizes your content strategy into a repeatable system. Binita helps define themes, formats, prompts, workflows, and quality controls so your brand can publish with more clarity and less friction.",
    deliverables: [
      "Content pillar and theme planning",
      "AI-assisted content calendar structure",
      "Prompt workflow design",
      "Editorial review and quality framework",
      "Repurposing workflow for key channels"
    ],
    benefits: [
      "Create more content without sacrificing brand voice",
      "Turn ideas into repeatable workflows",
      "Improve consistency across social, email, and web",
      "Give your team better prompts and review standards"
    ],
    idealFor: ["Personal brands", "Marketing teams", "Businesses publishing across multiple channels"],
    process: ["Content audit", "Pillar planning", "Workflow design", "Calendar and prompt handoff"],
    faqs: [
      {
        question: "Will the content sound AI-generated?",
        answer: "No. The workflow includes brand voice and editorial checkpoints to keep content clear, useful, and human."
      },
      {
        question: "Can this include social media content?",
        answer: "Yes. The system can include social posts, blogs, newsletters, campaign content, and repurposing."
      },
      {
        question: "Do you write the content too?",
        answer: "This service focuses on planning and workflow design, with content support available depending on scope."
      },
      {
        question: "Can my team use the prompts after the project?",
        answer: "Yes. The prompts and workflow are designed to be reusable."
      }
    ]
  },
  {
    slug: "lead-generation-funnel-optimization",
    title: "Lead Generation & Funnel Optimization",
    icon: "Funnel",
    summary: "Improve landing pages, lead capture, offers, messaging, and conversion paths with strategic AI support.",
    hero: "Turn more attention into qualified leads with sharper funnels and clearer conversion strategy.",
    description:
      "Binita reviews your lead generation flow and identifies ways to improve messaging, friction points, lead magnets, forms, follow-up, and conversion paths. AI is used as a strategic enhancer for research, personalization, and testing ideas.",
    deliverables: [
      "Funnel and landing page review",
      "Offer and lead magnet recommendations",
      "Lead capture strategy",
      "Messaging and conversion guidance",
      "Optimization action plan"
    ],
    benefits: [
      "Clarify why prospects should act now",
      "Reduce friction in the buyer journey",
      "Improve lead quality and follow-up consistency",
      "Spot conversion opportunities faster"
    ],
    idealFor: ["Businesses with traffic but weak conversion", "Founders launching new offers", "Teams improving campaigns"],
    process: ["Funnel review", "Messaging analysis", "Conversion recommendations", "Testing and improvement plan"],
    faqs: [
      {
        question: "Can this help if I already have ads running?",
        answer: "Yes. The service can improve the page, offer, and follow-up experience that paid traffic depends on."
      },
      {
        question: "Do you redesign landing pages?",
        answer: "The service includes messaging and strategy guidance, with design recommendations where needed."
      },
      {
        question: "What if I do not have a funnel yet?",
        answer: "Binita can help map a simple funnel from awareness to inquiry."
      },
      {
        question: "How is AI used in this process?",
        answer: "AI can support research, segmentation ideas, message testing, and faster analysis, while strategy remains human-led."
      }
    ]
  },
  {
    slug: "ai-tools-setup",
    title: "AI Tools Setup for Marketing Teams",
    icon: "Settings2",
    summary: "Select, structure, and onboard the right AI tools for practical marketing workflows and team productivity.",
    hero: "Build a marketing AI stack your team understands, trusts, and uses consistently.",
    description:
      "This service helps teams avoid random tool adoption by choosing and structuring AI tools around real workflows. Binita supports tool selection, usage guidelines, onboarding plans, and practical workflow integration.",
    deliverables: [
      "AI tool needs assessment",
      "Recommended marketing productivity stack",
      "Workflow setup guidance",
      "Team onboarding plan",
      "Usage guidelines and prompt starting points"
    ],
    benefits: [
      "Choose tools with more confidence",
      "Reduce wasted subscriptions and unused platforms",
      "Improve team adoption",
      "Create clearer standards for AI usage"
    ],
    idealFor: ["Marketing teams", "Small businesses adopting AI", "Founders comparing too many tools"],
    process: ["Needs assessment", "Tool shortlist", "Workflow mapping", "Team adoption plan"],
    faqs: [
      {
        question: "Will you recommend paid tools only?",
        answer: "No. Recommendations are based on fit, budget, and workflow needs, including free or low-cost options when useful."
      },
      {
        question: "Can this include training?",
        answer: "Yes. Onboarding and practical usage guidance can be included in the scope."
      },
      {
        question: "Is this only for large teams?",
        answer: "No. Solo founders and small teams often benefit most from a clear, lean AI stack."
      },
      {
        question: "Can you help us create internal AI guidelines?",
        answer: "Yes. The setup can include responsible usage principles and content review standards."
      }
    ]
  },
  {
    slug: "brand-growth-consulting",
    title: "Brand Growth Consulting",
    icon: "Sparkles",
    summary: "Strengthen positioning, messaging, audience alignment, and growth priorities with AI-informed strategy.",
    hero: "Shape a sharper brand story and growth direction for the audiences you want to reach.",
    description:
      "Binita helps businesses clarify what they stand for, who they serve, and how their message should evolve across digital channels. AI supports research and ideation, while the final direction stays grounded in business strategy.",
    deliverables: [
      "Positioning and messaging review",
      "Audience and competitor insight summary",
      "Growth priority recommendations",
      "Brand voice and message direction",
      "Content and campaign opportunity ideas"
    ],
    benefits: [
      "Communicate with more clarity",
      "Align brand, content, and campaigns",
      "Improve audience relevance",
      "Build confidence before scaling marketing activity"
    ],
    idealFor: ["Emerging brands", "Consultants and service providers", "Businesses refining their market position"],
    process: ["Brand discovery", "Audience insight", "Messaging refinement", "Growth roadmap"],
    faqs: [
      {
        question: "Is this branding or marketing strategy?",
        answer: "It sits between both: clarifying positioning and translating it into growth-focused marketing direction."
      },
      {
        question: "Can this help with a new offer launch?",
        answer: "Yes. Clear positioning and messaging are especially useful before launching a new offer."
      },
      {
        question: "Do you create visual identity assets?",
        answer: "This service focuses on strategy, messaging, and growth direction rather than logo or visual design."
      },
      {
        question: "How does AI support brand growth?",
        answer: "AI helps accelerate research, pattern discovery, content angles, and scenario planning."
      }
    ]
  }
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
