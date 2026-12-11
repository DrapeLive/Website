import Link from "next/link";
import { IconArrowRight, IconCode, IconDeviceMobile, IconWorld } from "@tabler/icons-react";
import { services } from "@/lib/services";

const serviceIcons = {
  "custom-software": IconCode,
  "website-development": IconWorld,
  "mobile-app-development": IconDeviceMobile,
};

export default function ServicesSection() {
  return (
    <section id="services" className="px-5 py-10 md:px-8 md:py-16">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-7 text-center text-4xl font-bold md:mb-10 lg:text-5xl">Services</h2>
        <div className="grid gap-5 md:grid-cols-3 md:gap-6">
          {services.map((service) => {
            const Icon = serviceIcons[service.slug];

            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className={`group flex flex-col rounded-2xl border border-black/20 p-6 transition-colors hover:border-olive md:p-8 ${service.slug === "custom-software" ? "bg-sage" : "bg-white/70"}`}
              >
                <span className="mb-5 flex size-14 items-center justify-center rounded-full border border-olive/30 bg-background/70 text-olive">
                  <Icon size={30} stroke={1.6} aria-hidden="true" />
                </span>
                <h3 className="text-2xl font-bold leading-tight text-olive lg:text-3xl">{service.name}</h3>
                <p className="mb-5 mt-3 flex-1 text-lg leading-relaxed text-neutral-700">{service.description}</p>
                <span aria-hidden="true" className="inline-flex items-center gap-2 text-base font-semibold underline-offset-4 group-hover:underline">
                  Explore service <IconArrowRight size={17} />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
