import { ActionLink } from "@/components/actionLink";
import Footer from "@/components/footer";
import { Header } from "@/components/header";
import {
  SALON_DEMO_DESCRIPTION,
  SALON_DEMO_LABEL,
  SALON_DEMO_PATH,
  SALON_DEMO_TITLE,
} from "@/lib/salon-demo";
import { pageMetadata } from "@/lib/site";
import SalonDashboard from "./salon-dashboard";

export const metadata = pageMetadata(SALON_DEMO_TITLE, SALON_DEMO_DESCRIPTION, SALON_DEMO_PATH);

export default function SalonDemoPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-7xl flex-1 px-5 pb-16 pt-24 md:px-8 md:pb-24 md:pt-28">
        <header className="mb-6 max-w-3xl">
          <p className="text-sm font-bold text-olive">{SALON_DEMO_LABEL}</p>
          <h1 className="mt-2 text-4xl leading-tight font-bold md:text-5xl">{SALON_DEMO_TITLE}</h1>
          <p className="mt-3 text-lg leading-relaxed text-neutral-700">
            Sample Salon is fictional. Add the suggested appointment, then mark it complete in the schedule.
          </p>
        </header>

        <SalonDashboard />

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-sage p-5 md:mt-10 md:p-7">
          <p className="max-w-md text-lg text-neutral-800">Tell us what you’d like to organise, whether it’s appointments, orders, or another part of your business.</p>
          <ActionLink href="/contact?service=custom-software" className="min-h-11">Want this for your business?</ActionLink>
        </div>
      </main>
      <Footer />
    </div>
  );
}
