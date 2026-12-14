import type { Metadata } from "next";

export const SITE_URL = "https://drapelive.in";
export const SITE_NAME = "Drape";
export const SITE_LOCALE = "en_IN";
export const CONTACT_EMAIL = "drapelive@gmail.com";
export const SOCIAL_LINKS = ["https://instagram.com/drape.live"];
export const SITE_DESCRIPTION =
  "Drape builds websites, apps, and custom software to help small businesses handle enquiries, track orders, and replace manual workflows.";
export const HOME_TITLE = "Websites, apps, and software for growing businesses";
export const CONTACT_TITLE = "Discuss your project";
export const CONTACT_DESCRIPTION =
  "Tell Drape about your custom software, website, or mobile app project. Work with our team remotely from wherever your business is based.";
export const SITE_SOCIAL_IMAGE = "/share/drape";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function pageMetadata(title: string, description: string, path: string, socialCard = "drape"): Metadata {
  const brandedTitle = `${title} | ${SITE_NAME}`;
  const image = `/share/${socialCard}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: brandedTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: `${title} by ${SITE_NAME}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle,
      description,
      images: [image],
    },
  };
}
