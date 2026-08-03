import { useEffect } from "react";
import { toAbsoluteUrl } from "../lib/imageHelpers";

const DEFAULT_META = {
  title: "Prospex Digitas | Digital Agency Manchester — Web, Brand & SEO",
  description:
    "Prospex Digitas is a full-service digital agency in Manchester helping startups and businesses with web development, brand identity, SEO optimisation, and business growth.",
  image: "/og-image.png",
  url: "https://www.prospexdigitas.com",
  type: "website",
};

function updateMetaTag(selector, attribute, value) {
  if (typeof document === "undefined") return;

  let element = document.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    if (selector.startsWith('meta[property="')) {
      const prop = selector.match(/property="([^"]+)"/)?.[1];
      if (prop) element.setAttribute("property", prop);
    } else if (selector.startsWith('meta[name="')) {
      const name = selector.match(/name="([^"]+)"/)?.[1];
      if (name) element.setAttribute("name", name);
    }
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
}

export function setPageMeta({ title, description, image, url, type } = {}) {
  if (typeof document === "undefined") return;

  const metaTitle = title || DEFAULT_META.title;
  const metaDescription = description || DEFAULT_META.description;
  const rawImage = image || DEFAULT_META.image;
  const metaImage = toAbsoluteUrl(rawImage);
  const metaUrl = url ? toAbsoluteUrl(url) : (typeof window !== "undefined" ? window.location.href : DEFAULT_META.url);
  const metaType = type || DEFAULT_META.type;

  document.title = metaTitle;

  updateMetaTag('meta[property="og:title"]', "content", metaTitle);
  updateMetaTag('meta[property="og:description"]', "content", metaDescription);
  updateMetaTag('meta[property="og:image"]', "content", metaImage);
  updateMetaTag('meta[property="og:url"]', "content", metaUrl);
  updateMetaTag('meta[property="og:type"]', "content", metaType);

  updateMetaTag('meta[name="twitter:card"]', "content", "summary_large_image");
  updateMetaTag('meta[name="twitter:title"]', "content", metaTitle);
  updateMetaTag('meta[name="twitter:description"]', "content", metaDescription);
  updateMetaTag('meta[name="twitter:image"]', "content", metaImage);
}

export function resetPageMeta() {
  setPageMeta(DEFAULT_META);
}

export default function useMetaTags(metaConfig) {
  const title = metaConfig?.title;
  const description = metaConfig?.description;
  const image = metaConfig?.image;
  const url = metaConfig?.url;
  const type = metaConfig?.type;

  useEffect(() => {
    if (!metaConfig) return;

    setPageMeta({ title, description, image, url, type });

    return () => {
      resetPageMeta();
    };
  }, [title, description, image, url, type]);
}
