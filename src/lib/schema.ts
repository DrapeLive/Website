import {
  CONTACT_EMAIL,
  ORGANIZATION_ID,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_SOCIAL_IMAGE,
  SITE_URL,
  SOCIAL_LINKS,
  WEBSITE_ID,
} from "./site";
import { services, type Service } from "./services";

type JsonLdNode = Record<string, unknown>;

const organization: JsonLdNode = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/web-app-manifest-512x512.png`,
  image: `${SITE_URL}${SITE_SOCIAL_IMAGE}`,
  email: CONTACT_EMAIL,
  description: SITE_DESCRIPTION,
  sameAs: SOCIAL_LINKS,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Malappuram",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  areaServed: "Worldwide",
};

const website: JsonLdNode = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: SITE_NAME,
  inLanguage: "en-IN",
  publisher: { "@id": ORGANIZATION_ID },
};

export const siteSchema: JsonLdNode = {
  "@context": "https://schema.org",
  "@graph": [organization, website],
};

function serviceNode(service: Service): JsonLdNode {
  const url = `${SITE_URL}/services/${service.slug}`;

  return {
    "@type": "Service",
    "@id": `${url}#service`,
    url,
    name: service.name,
    description: service.description,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: "Worldwide",
  };
}

export function serviceSchema(service: Service): JsonLdNode {
  return { "@context": "https://schema.org", ...serviceNode(service) };
}

export const servicesSchema: JsonLdNode = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Services offered by Drape",
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: serviceNode(service),
  })),
};

interface SoftwareApplicationInput {
  name: string;
  description: string;
  applicationCategory: string;
  operatingSystem?: string;
  path: string;
  image: string;
  installUrl?: string;
}

export function softwareApplicationSchema({
  name,
  description,
  applicationCategory,
  operatingSystem,
  path,
  image,
  installUrl,
}: SoftwareApplicationInput): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    applicationCategory,
    ...(operatingSystem ? { operatingSystem } : {}),
    ...(installUrl ? { installUrl } : {}),
    url: `${SITE_URL}${path}`,
    image: `${SITE_URL}${image}`,
    inLanguage: "en",
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function breadcrumbSchema(items: BreadcrumbItem[]): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
