import { IconMail } from "@tabler/icons-react";
import { Header } from "@/components/header";
import Footer from "@/components/footer";
import ContactForm from "@/components/contactForm";
import { JsonLd } from "@/components/json-ld";
import { findService } from "@/lib/services";
import {
  CONTACT_DESCRIPTION,
  CONTACT_EMAIL,
  CONTACT_TITLE,
  ORGANIZATION_ID,
  SITE_URL,
  WEBSITE_ID,
  pageMetadata,
} from "@/lib/site";

export const metadata = pageMetadata(CONTACT_TITLE, CONTACT_DESCRIPTION, "/contact", "contact");

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Drape",
  description: CONTACT_DESCRIPTION,
  url: SITE_URL + "/contact",
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": ORGANIZATION_ID },
};

type ContactPageProps = { searchParams: Promise<{ service?: string | string[] }> };

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const service = findService((await searchParams).service)?.slug;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <JsonLd data={contactPageSchema} />
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 px-5 pb-20 pt-28 md:px-8 md:pb-28 md:pt-36">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="mx-auto w-full max-w-xl lg:mx-0 lg:pt-8">
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">{CONTACT_TITLE}</h1>
            <p className="mt-5 text-lg leading-relaxed text-neutral-700 md:text-xl">
              Tell us what you’re building and what you want it to do. We’ll reply to clarify your needs and agree on the next step.
            </p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mt-6 inline-flex max-w-full items-center gap-3 rounded-xl bg-sage px-4 py-3 text-base font-medium text-neutral-900 transition-colors hover:bg-[#c3d2b5]">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/70">
                <IconMail size={20} aria-hidden="true" />
              </span>
              <span className="min-w-0 break-words">
                <span className="block text-sm text-neutral-700">Prefer email?</span>
                {CONTACT_EMAIL}
              </span>
            </a>
          </div>
          <ContactForm key={service} service={service} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
