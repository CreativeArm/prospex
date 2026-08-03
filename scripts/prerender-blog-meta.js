import fs from "node:fs";
import path from "node:path";

const DOMAIN = "https://www.prospexdigitas.com";
const DIST_DIR = path.resolve("dist");
const INDEX_HTML_PATH = path.join(DIST_DIR, "index.html");

if (!fs.existsSync(INDEX_HTML_PATH)) {
  console.error("dist/index.html not found. Run vite build first.");
  process.exit(1);
}

const templateHtml = fs.readFileSync(INDEX_HTML_PATH, "utf-8");

function findAssetUrl(prefix) {
  const assetsDir = path.join(DIST_DIR, "assets");
  if (fs.existsSync(assetsDir)) {
    const files = fs.readdirSync(assetsDir);
    const match = files.find((f) => f.startsWith(prefix));
    if (match) {
      return `${DOMAIN}/assets/${match}`;
    }
  }
  return `${DOMAIN}/og-image.png`;
}

const POSTS = [
  {
    slug: "how-much-does-a-website-cost-in-the-uk-in-2026",
    title: "How Much Does a Website Cost in the UK in 2026? | Prospex Digitas",
    description:
      "A complete breakdown of website design and development costs in the UK for 2026, from basic business sites to custom web applications.",
    imagePrefix: "serviceHero-",
  },
  {
    slug: "how-ai-is-reshaping-the-future-of-work",
    title: "How AI Is Reshaping the Future of Work | Prospex Digitas",
    description:
      "Artificial intelligence is changing how teams research, create, and deliver value. The real advantage comes from designing smarter workflows around it.",
    imagePrefix: "newImage-",
  },
  {
    slug: "the-state-of-mobile-ux-in-2026",
    title: "The State of Mobile UX in 2026 | Prospex Digitas",
    description:
      "Mobile products are judged in seconds. Speed, clarity, and thumb-friendly flows now matter more than decorative complexity.",
    imagePrefix: "simwa-",
  },
  {
    slug: "web-3-0-explained-beyond-the-buzzwords",
    title: "Web 3.0 Explained: Beyond the Buzzwords | Prospex Digitas",
    description:
      "There is still confusion around Web3. Here is the practical lens: ownership, interoperability, and where the model actually creates value.",
    imagePrefix: "work3-",
  },
  {
    slug: "why-responsive-design-is-still-king-in-2026",
    title: "Why Responsive Design Is Still King in 2026 | Prospex Digitas",
    description:
      "A polished brand can still fail if the layout breaks across devices. Responsive design remains one of the strongest signals of quality and trust.",
    imagePrefix: "portfolio-hero-",
  },
  {
    slug: "color-psychology-in-ux-design",
    title: "Color Psychology in UX Design | Prospex Digitas",
    description:
      "Color is never just decoration. It shapes trust, directs focus, and influences how users interpret your product before they read a word.",
    imagePrefix: "contact-",
  },
  {
    slug: "the-rise-of-no-code-tools-in-product-design",
    title: "The Rise of No-Code Tools in Product Design | Prospex Digitas",
    description:
      "No-code has evolved from a shortcut into a serious prototyping and delivery layer for teams that need speed without sacrificing clarity.",
    imagePrefix: "cta-",
  },
  {
    slug: "human-centered-ai-designing-for-trust-and-experience",
    title: "Human-Centered AI: Designing for Trust and Experience | Prospex Digitas",
    description:
      "As AI products become more common, trust is becoming the design challenge that separates adoption from hesitation.",
    imagePrefix: "about-",
  },
  {
    slug: "automating-your-workflow-with-ai-tools",
    title: "Automating Your Workflow with AI Tools | Prospex Digitas",
    description:
      "Automation works best when it supports repeatable decisions, not when it replaces context. The goal is better flow, not more complexity.",
    imagePrefix: "serviceHero-",
  },
  {
    slug: "brand-storytelling-that-actually-converts",
    title: "Brand Storytelling That Actually Converts | Prospex Digitas",
    description:
      "Good storytelling is not abstract. It helps people understand why your company exists, who it serves, and why they should trust it now.",
    imagePrefix: "aboutus-",
  },
];

function replaceOrAddMetaTag(html, propertyOrName, value, attr = "property") {
  const metaRegex = new RegExp(`<meta\\s+${attr}="${propertyOrName}"\\s+content="[^"]*"\\s*\\/?>`, "i");
  const newMeta = `<meta ${attr}="${propertyOrName}" content="${value}" />`;
  if (metaRegex.test(html)) {
    return html.replace(metaRegex, newMeta);
  }
  return html.replace("</head>", `  ${newMeta}\n</head>`);
}

function replaceTitle(html, title) {
  const titleRegex = /<title>[\s\S]*?<\/title>/i;
  return html.replace(titleRegex, `<title>${title}</title>`);
}

for (const post of POSTS) {
  const imageUrl = post.image || findAssetUrl(post.imagePrefix);
  const pageUrl = `${DOMAIN}/blog/${post.slug}`;

  let pageHtml = templateHtml;
  pageHtml = replaceTitle(pageHtml, post.title);
  pageHtml = replaceOrAddMetaTag(pageHtml, "og:title", post.title, "property");
  pageHtml = replaceOrAddMetaTag(pageHtml, "og:description", post.description, "property");
  pageHtml = replaceOrAddMetaTag(pageHtml, "og:image", imageUrl, "property");
  pageHtml = replaceOrAddMetaTag(pageHtml, "og:url", pageUrl, "property");
  pageHtml = replaceOrAddMetaTag(pageHtml, "og:type", "article", "property");

  pageHtml = replaceOrAddMetaTag(pageHtml, "twitter:card", "summary_large_image", "name");
  pageHtml = replaceOrAddMetaTag(pageHtml, "twitter:title", post.title, "name");
  pageHtml = replaceOrAddMetaTag(pageHtml, "twitter:description", post.description, "name");
  pageHtml = replaceOrAddMetaTag(pageHtml, "twitter:image", imageUrl, "name");

  const postDir = path.join(DIST_DIR, "blog", post.slug);
  fs.mkdirSync(postDir, { recursive: true });
  fs.writeFileSync(path.join(postDir, "index.html"), pageHtml, "utf-8");

  const blogDir = path.join(DIST_DIR, "blog");
  fs.mkdirSync(blogDir, { recursive: true });
  fs.writeFileSync(path.join(blogDir, `${post.slug}.html`), pageHtml, "utf-8");

  console.log(`[prerender] Generated static HTML meta for /blog/${post.slug}`);
}

console.log("[prerender] Completed blog social meta generation.");
