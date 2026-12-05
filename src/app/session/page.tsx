import type { Metadata } from "next";
import { Header } from "@/components/header";
import Footer from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { FAQS, SESSION } from "./data";
import { SessionSections } from "./components";

const pageDescription =
  "Learn Flutter online live in Kerala with beginner-friendly, hands-on Dart and app development training. Build practical apps in Basic or Premium sessions.";

export const metadata: Metadata = {
  title: "Flutter App Development Session",
  description: pageDescription,
  alternates: {
    canonical: "https://drapelive.in/flutter-session",
  },
  openGraph: {
    title: "Flutter App Development Session | Drape",
    description: pageDescription,
    url: "https://drapelive.in/flutter-session",
    siteName: "Drape",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Flutter App Development Session | Drape",
    description: pageDescription,
  },
};

const offer = (
  plan: (typeof SESSION)["basic"] | (typeof SESSION)["premium"],
) => {
  const paymentUrl = /^https?:\/\//i.test(plan.paymentLink)
    ? plan.paymentLink
    : undefined;

  return {
    "@type": "Offer",
    name: plan.name,
    price: plan.price,
    priceCurrency: "INR",
    ...(paymentUrl ? { url: paymentUrl } : {}),
  };
};

const courseSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: SESSION.name,
  description:
    "Live, hands-on online Flutter and Dart training for beginners, with Basic and Premium plans.",
  provider: {
    "@type": "Organization",
    name: "Drape",
    url: "https://drapelive.in",
  },
  offers: [offer(SESSION.basic), offer(SESSION.premium)],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function FlutterSessionPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <JsonLd data={[courseSchema, faqSchema]} />
      <Header />
      <main id="main-content" className="flex-1">
        <SessionSections />
      </main>
      <Footer />
    </div>
  );
}
