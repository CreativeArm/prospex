import aboutImage from "../assets/about.jpg";
import aboutStoryImage from "../assets/aboutus.jpg";
import contactImage from "../assets/contact.jpg";
import ctaImage from "../assets/cta.jpg";
import innovationImage from "../assets/newImage.png";
import portfolioImage from "../assets/portfolio-hero.jpg";
import serviceImage from "../assets/serviceHero.png";
import strategyImage from "../assets/simwa.png";
import workflowImage from "../assets/work3.png";

export function slugify(value = "") {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const seedPosts = [
  {
    id: "seed-future-of-work",
    slug: "how-ai-is-reshaping-the-future-of-work",
    title: "How AI Is Reshaping the Future of Work",
    excerpt:
      "Artificial intelligence is changing how teams research, create, and deliver value. The real advantage comes from designing smarter workflows around it.",
    category: "AI",
    coverImage: innovationImage,
    authorName: "Abiola Lawrence",
    authorRole: "Content Strategist",
    authorAvatar: "/icon1.png",
    readTime: "8 min read",
    publishedAt: "2026-04-12T09:00:00.000Z",
    status: "published",
    featured: true,
    tags: ["AI", "Future of Work", "Strategy"],
    content: `AI is no longer a distant trend. It is already changing the way teams brainstorm ideas, produce content, analyze customer behavior, and make decisions under pressure.

## Understanding the Current Landscape
Most organizations are not struggling because they lack access to tools. They are struggling because their workflows were built for a slower era. When AI enters a team without a clear process, it creates noise instead of momentum.

The companies seeing real gains treat AI as an operating layer. They document repeatable tasks, identify slow handoffs, and introduce automation where it removes friction instead of removing judgment.

## Crafting a Strategy to Embrace AI
The strongest AI strategy starts with a few sharp questions. Where do teams lose time? Which decisions require speed, but still need human oversight? What knowledge is scattered across too many tools?

Once those answers are visible, AI can support research synthesis, draft generation, reporting, and customer communication in ways that feel practical instead of experimental.

## Continuous Improvement for Long-Term Success
AI adoption is not a one-time implementation project. Teams need a rhythm for reviewing prompts, improving output quality, and measuring whether the new workflow is actually saving time.

Short feedback loops matter. If your team audits what worked each week, small improvements compound quickly.

## AI Is Not Just About Efficiency
Efficiency is the easiest benefit to measure, but it is rarely the most important one. The real shift is that AI creates room for teams to think more clearly, respond faster, and spend more time on high-value creative work.

That means the future of work belongs to teams that can combine human judgment with systems that scale insight.`,
  },
  {
    id: "seed-mobile-ux",
    slug: "the-state-of-mobile-ux-in-2026",
    title: "The State of Mobile UX in 2026",
    excerpt:
      "Mobile products are judged in seconds. Speed, clarity, and thumb-friendly flows now matter more than decorative complexity.",
    category: "UX",
    coverImage: strategyImage,
    authorName: "Prospex Editorial",
    authorRole: "Design Desk",
    authorAvatar: "/icon1.png",
    readTime: "6 min read",
    publishedAt: "2026-04-08T08:30:00.000Z",
    status: "published",
    featured: false,
    tags: ["UX", "Mobile", "Product Design"],
    content: `Mobile experiences are becoming more intentional, not more crowded. The products that perform best are reducing choice overload and making every interaction easier to complete one-handed.

## Friction Is More Visible on Small Screens
On mobile, every extra input, modal, or unclear label has a cost. Users notice hesitation immediately because the screen leaves very little room for confusion.

## Interfaces Need Stronger Prioritization
Designers are moving away from trying to show everything at once. Instead, they are highlighting the next best action and making supporting content progressively visible.

## Performance Is Part of the Experience
Fast loading, stable layout, and smooth transitions all contribute to trust. If the interface feels unstable, users assume the product is unreliable.

## What Teams Should Focus On
Start with task completion. If a user can finish the core flow quickly, the design is doing its job. Visual polish matters, but clarity wins first.`,
  },
  {
    id: "seed-web3",
    slug: "web-3-0-explained-beyond-the-buzzwords",
    title: "Web 3.0 Explained: Beyond the Buzzwords",
    excerpt:
      "There is still confusion around Web3. Here is the practical lens: ownership, interoperability, and where the model actually creates value.",
    category: "Technology",
    coverImage: workflowImage,
    authorName: "Prospex Editorial",
    authorRole: "Technology Desk",
    authorAvatar: "/icon1.png",
    readTime: "7 min read",
    publishedAt: "2026-04-04T12:15:00.000Z",
    status: "published",
    featured: false,
    tags: ["Technology", "Web3", "Innovation"],
    content: `Web3 is often introduced through jargon, which makes it harder to evaluate realistically. A better approach is to look at what it promises operationally.

## Ownership Changes the Product Relationship
The clearest shift is that users can hold assets, identities, or permissions directly instead of renting access entirely through a platform.

## Interoperability Is the Larger Opportunity
When systems can share assets and identity more fluidly, products become easier to extend across ecosystems.

## Not Every Product Needs It
Many companies chase Web3 language before confirming user demand. The technology only matters when it solves a trust, portability, or ownership problem more effectively than existing tools.

## Practical Evaluation Matters
The right question is not whether Web3 is the future. It is whether a decentralized model improves the experience for your users in a measurable way.`,
  },
  {
    id: "seed-responsive-design",
    slug: "why-responsive-design-is-still-king-in-2026",
    title: "Why Responsive Design Is Still King in 2026",
    excerpt:
      "A polished brand can still fail if the layout breaks across devices. Responsive design remains one of the strongest signals of quality and trust.",
    category: "Design",
    coverImage: portfolioImage,
    authorName: "Prospex Editorial",
    authorRole: "Design Desk",
    authorAvatar: "/icon1.png",
    readTime: "5 min read",
    publishedAt: "2026-03-29T10:00:00.000Z",
    status: "published",
    featured: false,
    tags: ["Responsive Design", "Frontend", "UX"],
    content: `Responsive design is still foundational because audiences do not experience your brand in one fixed context.

## Consistency Builds Trust
When the same site feels polished on desktop, tablet, and phone, it communicates maturity. Broken spacing, cut-off text, and awkward stacking do the opposite.

## Layout Needs to Follow Intent
Responsive work is not only about shrinking components. It is about understanding what matters most at each breakpoint and adjusting the hierarchy accordingly.

## Speed and Readability Work Together
Good responsive design also reduces clutter, which can improve performance and make content easier to scan.

## Great Brands Respect Every Screen
If your digital experience only feels premium on one device, it does not feel premium enough.`,
  },
  {
    id: "seed-color-psychology",
    slug: "color-psychology-in-ux-design",
    title: "Color Psychology in UX Design",
    excerpt:
      "Color is never just decoration. It shapes trust, directs focus, and influences how users interpret your product before they read a word.",
    category: "Design",
    coverImage: contactImage,
    authorName: "Abiola Lawrence",
    authorRole: "Content Strategist",
    authorAvatar: "/icon1.png",
    readTime: "4 min read",
    publishedAt: "2026-03-23T14:45:00.000Z",
    status: "published",
    featured: false,
    tags: ["Branding", "Color", "UX"],
    content: `Color sets the emotional temperature of an interface quickly. Users form impressions before they understand structure, copy, or functionality.

## Meaning Depends on Context
Green might suggest growth, calm, or success. Red might signal urgency or danger. The surrounding typography, layout, and messaging shape that interpretation.

## Contrast Supports Decision-Making
The most important color job in UX is not mood. It is clarity. Strong contrast helps users find the next action and reduces cognitive strain.

## Brand Systems Need Discipline
The best interfaces use a restrained palette with clear rules for primary actions, supportive accents, and neutral surfaces.

## Emotion and Utility Should Align
When color supports both brand personality and usability, the interface feels more convincing.`,
  },
  {
    id: "seed-no-code",
    slug: "the-rise-of-no-code-tools-in-product-design",
    title: "The Rise of No-Code Tools in Product Design",
    excerpt:
      "No-code has evolved from a shortcut into a serious prototyping and delivery layer for teams that need speed without sacrificing clarity.",
    category: "Product",
    coverImage: ctaImage,
    authorName: "Prospex Editorial",
    authorRole: "Product Desk",
    authorAvatar: "/icon1.png",
    readTime: "6 min read",
    publishedAt: "2026-03-18T09:40:00.000Z",
    status: "published",
    featured: false,
    tags: ["No-Code", "Product", "Tools"],
    content: `No-code tools are changing how teams validate ideas. They shorten the distance between a concept and a usable experience.

## Fast Iteration Has Strategic Value
Teams can test messaging, navigation, and user flows earlier, which reduces waste later in the build cycle.

## Collaboration Improves
Designers, strategists, and founders can work closer to the product itself instead of relying on static mockups alone.

## The Best Use Cases Are Clear
No-code shines for prototypes, landing pages, internal tools, and lightweight workflows.

## It Is a Capability, Not a Replacement
The strongest teams use no-code and code together, choosing the right level of flexibility for the job.`,
  },
  {
    id: "seed-human-ai",
    slug: "human-centered-ai-designing-for-trust-and-experience",
    title: "Human-Centered AI: Designing for Trust and Experience",
    excerpt:
      "As AI products become more common, trust is becoming the design challenge that separates adoption from hesitation.",
    category: "AI",
    coverImage: aboutImage,
    authorName: "Abiola Lawrence",
    authorRole: "Content Strategist",
    authorAvatar: "/icon1.png",
    readTime: "7 min read",
    publishedAt: "2026-03-11T11:20:00.000Z",
    status: "published",
    featured: false,
    tags: ["AI", "Trust", "UX"],
    content: `AI experiences need more than powerful models. They need clear boundaries, understandable feedback, and design patterns that help users feel in control.

## Transparency Reduces Anxiety
Users are more comfortable when they know what the system is doing, what data it is using, and where human oversight still matters.

## Confidence Needs Calibration
Overconfident interfaces create disappointment. Good AI design presents uncertainty honestly and makes it easy to verify important outputs.

## Human Override Matters
Trust grows when users can correct, refine, or reject results without friction.

## Experience Design Shapes Adoption
When AI feels collaborative rather than mysterious, people are more likely to build it into real workflows.`,
  },
  {
    id: "seed-automation-workflows",
    slug: "automating-your-workflow-with-ai-tools",
    title: "Automating Your Workflow with AI Tools",
    excerpt:
      "Automation works best when it supports repeatable decisions, not when it replaces context. The goal is better flow, not more complexity.",
    category: "Operations",
    coverImage: serviceImage,
    authorName: "Prospex Editorial",
    authorRole: "Operations Desk",
    authorAvatar: "/icon1.png",
    readTime: "5 min read",
    publishedAt: "2026-03-05T16:10:00.000Z",
    status: "published",
    featured: false,
    tags: ["Automation", "AI", "Operations"],
    content: `AI automation is most effective when it starts with predictable tasks and clear success criteria.

## Map the Workflow First
If the process is unclear, automation will only speed up confusion. Teams need to understand where information enters, who approves it, and what the output should look like.

## Focus on Repetition
The best automation targets include summaries, follow-ups, first drafts, classification, and reporting.

## Keep Humans on the High-Stakes Decisions
Approvals, strategy, and sensitive communication still need human judgment.

## Small Wins Create Momentum
When teams automate one painful process successfully, it becomes much easier to identify the next opportunity.`,
  },
  {
    id: "seed-brand-storytelling",
    slug: "brand-storytelling-that-actually-converts",
    title: "Brand Storytelling That Actually Converts",
    excerpt:
      "Good storytelling is not abstract. It helps people understand why your company exists, who it serves, and why they should trust it now.",
    category: "Branding",
    coverImage: aboutStoryImage,
    authorName: "Prospex Editorial",
    authorRole: "Brand Desk",
    authorAvatar: "/icon1.png",
    readTime: "6 min read",
    publishedAt: "2026-02-28T13:00:00.000Z",
    status: "published",
    featured: false,
    tags: ["Branding", "Storytelling", "Marketing"],
    content: `Brands earn attention when they communicate with clarity. Strong storytelling connects mission, proof, and customer relevance in a way that feels believable.

## Story Should Support Positioning
The story is not separate from strategy. It should reinforce what makes the brand distinct and why that distinction matters.

## Specificity Beats Vague Inspiration
Concrete examples, outcomes, and values are easier to trust than generic motivational language.

## Conversion Follows Clarity
When people understand your promise quickly, they are more likely to engage, inquire, and remember you.

## A Strong Story Needs Repetition
The best brand narratives show up consistently across the site, social channels, proposals, and sales conversations.`,
  },
  {
    id: "seed-website-cost-uk-2026",
    slug: "how-much-does-a-website-cost-in-the-uk-in-2026",
    title: "How Much Does a Website Cost in the UK in 2026?",
    excerpt:
      "A complete breakdown of website design and development costs in the UK for 2026, from basic business sites to custom web applications.",
    category: "Web Design",
    coverImage: serviceImage,
    authorName: "Prospex Editorial",
    authorRole: "Strategy & Tech Desk",
    authorAvatar: "/icon1.png",
    readTime: "7 min read",
    publishedAt: "2026-04-15T10:00:00.000Z",
    status: "published",
    featured: false,
    tags: ["Web Development", "Pricing", "UK Business"],
    content: `Building or redesigning a website in 2026 is one of the most critical investments a business can make. However, website pricing in the UK varies widely depending on functionality, design complexity, and technical requirements.

## 1. Basic Template & Brochure Sites (£500 – £2,500)
For startups and small businesses needing a clean online presence with standard pages (Home, About, Services, Contact), template-based builds offer speed and affordability.

## 2. Custom Designed Business Websites (£2,500 – £8,000)
For growing companies looking to build a unique brand presence with tailored UX, animations, lead generation forms, and speed optimization.

## 3. E-Commerce Platforms (£3,500 – £15,000+)
Online stores with payment gateways, inventory management, product filters, and customer accounts require specialized development for security and performance.

## 4. Custom Web Applications & Enterprise Portals (£10,000+)
For platforms requiring custom backend logic, APIs, database integration, or high-scale traffic handling.

## Key Factors That Influence Cost
- **Custom Design vs. Templates**: Bespoke UI/UX requires dedicated design iterations.
- **Content & Copywriting**: Professional copywriting and asset creation.
- **SEO & Performance Tuning**: Technical SEO, speed optimization, and schema markup.
- **Ongoing Maintenance**: Security updates, hosting, and continuous improvements.

Understanding your business goals will help you choose the right tier and ensure maximum return on investment.`,
  },
];

