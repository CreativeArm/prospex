const BLOCK_TAGS = new Set(["p", "h1", "h2", "h3", "ul", "ol", "li"]);
const INLINE_TAGS = new Set(["strong", "em", "u", "br", "a"]);
const MEDIA_TAGS = new Set(["img"]);
const ALLOWED_TAGS = new Set([...BLOCK_TAGS, ...INLINE_TAGS, ...MEDIA_TAGS, "b", "i"]);

function isSafeImageSource(value = "") {
  return /^(https?:\/\/|\/)/i.test(value.trim());
}

function isSafeUrl(value = "") {
  return /^(https?:\/\/|\/|#|mailto:|tel:)/i.test(value.trim());
}

function escapeHtml(value = "") {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatInlineMarkdown(value = "") {
  return escapeHtml(value)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/__([^_]+)__/g, "<u>$1</u>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, text, url) => {
      const safeUrl = isSafeUrl(url) ? escapeHtml(url.trim()) : "#";
      const isExternal = /^https?:\/\//i.test(safeUrl);
      return `<a href="${safeUrl}"${isExternal ? ' target="_blank" rel="noopener noreferrer"' : ""}>${text}</a>`;
    });
}

function serializeNode(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    return escapeHtml(node.textContent || "");
  }

  if (node.nodeType !== Node.ELEMENT_NODE) {
    return "";
  }

  const tagName = node.tagName.toLowerCase();

  if (!ALLOWED_TAGS.has(tagName)) {
    return Array.from(node.childNodes).map(serializeNode).join("");
  }

  const normalizedTag =
    tagName === "b" ? "strong" : tagName === "i" ? "em" : tagName;

  if (normalizedTag === "br") {
    return "<br>";
  }

  if (normalizedTag === "img") {
    const src = node.getAttribute("src") || "";
    const alt = node.getAttribute("alt") || "";

    if (!isSafeImageSource(src)) {
      return "";
    }

    return `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}">`;
  }

  if (normalizedTag === "a") {
    const href = node.getAttribute("href") || "#";
    const target = node.getAttribute("target") || "";
    const rel = node.getAttribute("rel") || "";

    const safeHref = isSafeUrl(href) ? escapeHtml(href.trim()) : "#";
    const children = Array.from(node.childNodes).map(serializeNode).join("");

    const targetAttr = target ? ` target="${escapeHtml(target)}"` : "";
    const relAttr = rel
      ? ` rel="${escapeHtml(rel)}"`
      : target === "_blank"
        ? ' rel="noopener noreferrer"'
        : "";

    return `<a href="${safeHref}"${targetAttr}${relAttr}>${children}</a>`;
  }

  const children = Array.from(node.childNodes).map(serializeNode).join("");
  return `<${normalizedTag}>${children}</${normalizedTag}>`;
}

export function isRichTextContent(content = "") {
  return /<\/?[a-z][\s\S]*>/i.test(content);
}

export function sanitizeRichTextHtml(html = "") {
  if (!html) {
    return "<p></p>";
  }

  if (typeof window === "undefined" || typeof DOMParser === "undefined") {
    return html;
  }

  const parsed = new DOMParser().parseFromString(html, "text/html");
  const sanitized = Array.from(parsed.body.childNodes).map(serializeNode).join("");

  return sanitized.trim() || "<p></p>";
}

export function markdownToHtml(content = "") {
  const lines = String(content).replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index].trim();

    if (!line) {
      index += 1;
      continue;
    }

    if (line.startsWith("### ")) {
      blocks.push(`<h3>${formatInlineMarkdown(line.slice(4))}</h3>`);
      index += 1;
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push(`<h2>${formatInlineMarkdown(line.slice(3))}</h2>`);
      index += 1;
      continue;
    }

    if (line.startsWith("# ")) {
      blocks.push(`<h1>${formatInlineMarkdown(line.slice(2))}</h1>`);
      index += 1;
      continue;
    }

    if (line.startsWith("- ")) {
      const items = [];

      while (index < lines.length && lines[index].trim().startsWith("- ")) {
        items.push(
          `<li>${formatInlineMarkdown(lines[index].trim().slice(2))}</li>`,
        );
        index += 1;
      }

      blocks.push(`<ul>${items.join("")}</ul>`);
      continue;
    }

    const paragraphLines = [];

    while (
      index < lines.length &&
      lines[index].trim() &&
      !lines[index].trim().startsWith("# ") &&
      !lines[index].trim().startsWith("## ") &&
      !lines[index].trim().startsWith("### ") &&
      !lines[index].trim().startsWith("- ")
    ) {
      paragraphLines.push(lines[index].trim());
      index += 1;
    }

    blocks.push(`<p>${formatInlineMarkdown(paragraphLines.join(" "))}</p>`);
  }

  return blocks.join("") || "<p></p>";
}

export function toEditorHtml(content = "") {
  if (!content) {
    return "<p></p>";
  }

  return isRichTextContent(content)
    ? sanitizeRichTextHtml(content)
    : markdownToHtml(content);
}
