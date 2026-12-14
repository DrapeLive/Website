import React from "react";
import { ActionLink } from "@/components/actionLink";
import { Header } from "@/components/header";
import Footer from "@/components/footer";
import About from "@/components/about";
import TeamSection from "@/components/team";
import ServicesSection from "@/components/services";
import ProjectsSection from "@/components/projects";
import Faq from "@/components/faq";
import HeroAnimation from "@/components/heroAnimation";
import { JsonLd } from "@/components/json-ld";
import {
  SALON_DEMO_LABEL,
  SALON_DEMO_PATH,
  appointmentEnd,
  demoServices,
  displayTime,
  sampleAppointments,
  stylists,
} from "@/lib/salon-demo";
import { servicesSchema } from "@/lib/schema";
import { HOME_TITLE, SITE_DESCRIPTION, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(HOME_TITLE, SITE_DESCRIPTION, "/");

const HeroSection: React.FC = () => {
  return (
    <section className="flex items-center px-5 pb-8 pt-28 md:px-8 md:pb-12 md:pt-32 lg:min-h-[min(620px,80svh)]">
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid items-center gap-7 md:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <h1 className="max-w-3xl text-4xl leading-[1.08] font-bold sm:text-5xl lg:text-[64px]">
              <span className="text-olive">Websites, apps, and software</span> for growing businesses
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-neutral-700 sm:text-xl lg:text-2xl">
              We help small businesses handle enquiries, keep track of orders, and replace manual work like scheduling and billing.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ActionLink href="/contact">Discuss your project</ActionLink>
              <ActionLink href={SALON_DEMO_PATH} variant="secondary">Try the salon dashboard</ActionLink>
            </div>
          </div>
          <div className="flex justify-center md:justify-end">
            <HeroAnimation />
          </div>
        </div>
      </div>
    </section>
  );
};

function SalonDemoSection() {
  return (
    <section id="salon-demo" aria-labelledby="salon-demo-heading" className="px-5 pb-8 md:px-8 md:pb-12">
      <div className="mx-auto grid max-w-7xl items-center gap-6 rounded-2xl border border-olive/25 bg-sage p-5 md:grid-cols-2 md:gap-8 md:p-9">
        <div>
          <p className="text-sm font-bold text-neutral-800">{SALON_DEMO_LABEL}</p>
          <h2 id="salon-demo-heading" className="mt-2 text-3xl leading-tight font-bold md:text-4xl">One schedule for every stylist.</h2>
          <p className="mt-3 max-w-md text-lg leading-relaxed text-neutral-800">
            Try a sample dashboard to add an appointment, see each stylist’s schedule, and catch overlaps.
          </p>
          <ActionLink href={SALON_DEMO_PATH} className="mt-5">Try the salon dashboard</ActionLink>
        </div>
        <div className="min-w-0 rounded-xl border border-olive/25 bg-background p-4 md:p-5">
          <h3 className="mb-3 text-xl font-bold">Sample schedule</h3>
          <ul className="grid gap-2.5 min-[480px]:grid-cols-2">
            {sampleAppointments.slice(0, 2).map((appointment) => (
              <li key={appointment.id} className="min-w-0 rounded-lg border border-black/15 bg-white/75 px-3 py-2.5">
                <h4 className="text-lg font-bold">{stylists[appointment.stylist]}</h4>
                <p className="text-neutral-800">{demoServices[appointment.service].name}</p>
                <p className="text-sm text-neutral-700">{displayTime(appointment.start)}–{displayTime(appointmentEnd(appointment))}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const Home: React.FC = () => {
  return (
    <div className="marketing-home min-h-screen bg-background">
      <JsonLd data={servicesSchema} />
      <Header />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <SalonDemoSection />
        <div className="flex flex-col pb-14 md:pb-20">
          <ServicesSection />
          <ProjectsSection />
          <About />
          <TeamSection />
          <Faq />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
