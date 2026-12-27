import type { Metadata } from "next";
import "./globals.css";
import { isPreview, siteUrl } from "@/lib/site-url";
const origin = siteUrl();

export const metadata: Metadata = {
  metadataBase: origin,
  alternates: { canonical: origin },
  robots: isPreview ? { index: false, follow: false } : undefined,
  title: "Ashish Kumar Sahu | Software Engineer",
  description: "Portfolio of Ashish Kumar Sahu, a computer science student building full-stack applications and exploring distributed systems.",
  openGraph: {
    title: "Ashish Kumar Sahu | Software Engineer",
    description: "Selected software projects, technical skills and academic work.",
    type: "website",
    url: origin,
    images: [{ url: "/social-preview.png", width: 1200, height: 630, alt: "Ashish Kumar Sahu portfolio" }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icon.svg" },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      {/* Extensions can add body attributes such as cz-shortcut-listen before hydration. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
