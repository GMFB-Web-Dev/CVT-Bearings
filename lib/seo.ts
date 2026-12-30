import type { Metadata } from "next";

// SEO always names the verified public domain; checkout keeps its own configured origin.
export const SITE_SEO_ORIGIN = "https://www.cvtbearings.co.nz";

type PageMetadata = {
  title: string;
  description: string;
  path: string;
  keywords: string[];
  image: string;
  imageTitle: string;
  imageAlt: string;
};

export function siteOrigin() {
  return SITE_SEO_ORIGIN;
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords,
  image,
  imageTitle,
  imageAlt,
}: PageMetadata): Metadata {
  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "CVT Bearings",
      locale: "en_NZ",
      type: "website",
      images: [{ url: image, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image, alt: imageAlt }],
    },
    other: {
      "feature-image-title": imageTitle,
    },
  };
}
