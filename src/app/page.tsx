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
import { servicesSchema } from "@/lib/schema";
import { HOME_TITLE, SITE_DESCRIPTION, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(HOME_TITLE, SITE_DESCRIPTION, "/");

const HeroSection: React.FC = () => {
  return (
    <section className="flex items-center px-5 pb-10 pt-28 md:px-8 md:pb-16 md:pt-36 lg:min-h-[min(740px,90svh)]">
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid items-center gap-7 md:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <h1 className="max-w-3xl text-4xl leading-[1.08] font-bold sm:text-5xl lg:text-[64px]">
              <span className="text-olive">Custom software</span> for growing businesses
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-neutral-700 sm:text-xl lg:text-2xl">
              Bring orders, inventory, billing, and other daily work into software built around your team. Drape also builds websites and mobile apps, working remotely with businesses worldwide from Kerala, India.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ActionLink href="/contact">Discuss your project</ActionLink>
              <ActionLink href="#projects" variant="secondary">See our work</ActionLink>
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

const Home: React.FC = () => {
  return (
    <div className="marketing-home min-h-screen bg-background">
      <JsonLd data={servicesSchema} />
      <Header />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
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
