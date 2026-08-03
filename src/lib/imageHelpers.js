function isAbsoluteUrl(value) {
  return /^https?:\/\//i.test(value);
}

function buildUnsplashDownloadUrl(photoId) {
  return `https://unsplash.com/photos/${photoId}/download?force=true&w=1600&q=80`;
}

function normalizeUnsplashAssetUrl(url) {
  const nextUrl = new URL(url);

  if (nextUrl.hostname === "images.unsplash.com") {
    if (!nextUrl.searchParams.has("auto")) {
      nextUrl.searchParams.set("auto", "format");
    }

    if (!nextUrl.searchParams.has("fit")) {
      nextUrl.searchParams.set("fit", "crop");
    }

    if (!nextUrl.searchParams.has("w")) {
      nextUrl.searchParams.set("w", "1600");
    }

    if (!nextUrl.searchParams.has("q")) {
      nextUrl.searchParams.set("q", "80");
    }
  }

  return nextUrl.toString();
}

function normalizeUnsplashPageUrl(url) {
  const nextUrl = new URL(url);

  if (nextUrl.hostname !== "unsplash.com") {
    return url;
  }

  const segments = nextUrl.pathname.split("/").filter(Boolean);
  const photosIndex = segments.findIndex((segment) => segment === "photos");
  const photoId = photosIndex >= 0 ? segments[photosIndex + 1] : "";

  if (!photoId) {
    return url;
  }

  if (segments.includes("download")) {
    return buildUnsplashDownloadUrl(photoId);
  }

  return buildUnsplashDownloadUrl(photoId);
}

export function normalizeExternalImageUrl(value) {
  const trimmed = String(value || "").trim();

  if (!trimmed || !isAbsoluteUrl(trimmed)) {
    return trimmed;
  }

  try {
    const nextUrl = new URL(trimmed);

    if (nextUrl.hostname === "unsplash.com") {
      return normalizeUnsplashPageUrl(trimmed);
    }

    if (nextUrl.hostname === "images.unsplash.com") {
      return normalizeUnsplashAssetUrl(trimmed);
    }

    return trimmed;
  } catch {
    return trimmed;
  }
}

export function toAbsoluteUrl(value = "") {
  const trimmed = String(value || "").trim();

  if (!trimmed) {
    return "";
  }

  if (isAbsoluteUrl(trimmed)) {
    return trimmed;
  }

  const origin =
    typeof window !== "undefined" && window.location.origin
      ? window.location.origin
      : "https://www.prospexdigitas.com";

  const path = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return `${origin}${path}`;
}
