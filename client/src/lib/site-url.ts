// Vercel exposes hostnames without a scheme, including on preview builds.
export function siteUrl(): URL {
  const override = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  const origin = override || (host && `https://${host}`);
  if (!origin && process.env.VERCEL === "1") {
    throw new Error("Enable Vercel system environment variables or set NEXT_PUBLIC_SITE_URL.");
  }

  const url = new URL(origin || `http://localhost:${process.env.PORT || 3000}`);
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) {
    throw new Error("NEXT_PUBLIC_SITE_URL must be an HTTP(S) URL without credentials.");
  }
  return new URL(url.origin);
}

export const isPreview = process.env.VERCEL_ENV === "preview";
