import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ActionLink } from "@/components/actionLink";
import { Breadcrumbs } from "@/components/breadcrumbs";
import Footer from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { findService, services } from "@/lib/services";
import { pageMetadata } from "@/lib/site";

type ServicePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const service = findService((await params).slug);
  if (!service) notFound();

  return pageMetadata(service.heading, service.description, `/services/${service.slug}`, service.slug);
}

export default async function ServicePage({ params }: ServicePageProps) {
  const service = findService((await params).slug);
  if (!service) notFound();

  const inquiryLink = `/contact?service=${service.slug}`;
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: service.name, path: `/services/${service.slug}` },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <JsonLd data={[breadcrumbSchema(breadcrumbs), serviceSchema(service)]} />
      <Header />
      <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-5 pb-20 pt-28 md:px-8 md:pt-36" tabIndex={-1}>
        <Breadcrumbs items={breadcrumbs.map(({ name, path }) => ({ label: name, href: path }))} />
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-16">
          <div>
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">{service.heading}</h1>
            <p className="mt-5 max-w-2xl text-xl leading-relaxed text-neutral-700">{service.description}</p>
            <ActionLink href={inquiryLink} className="mt-7">Discuss your project</ActionLink>
          </div>
          <div className="rounded-2xl bg-sage p-6 md:p-9">
            <h2 className="text-2xl font-bold">Who it’s for</h2>
            <p className="mt-2 text-lg leading-relaxed">{service.audience}</p>
          </div>
        </div>

        <section className="mt-14 md:mt-20">
          <h2 className="text-3xl font-bold md:text-4xl">What we can build</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {service.capabilities.map(({ title, text }) => (
              <div key={title} className="rounded-2xl border border-black/15 bg-white/65 p-6">
                <h3 className="text-2xl font-bold text-olive">{title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-neutral-700">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-2 md:gap-14">
          <section>
            <h2 className="text-3xl font-bold">See how we build</h2>
            <ul className="mt-4 space-y-3">
              {service.examples.map(({ name, href, text }) => (
                <li key={href} className="rounded-xl border border-black/15 bg-white/50 px-5 py-4">
                  <Link href={href} className="text-xl font-bold text-olive underline underline-offset-4">{name}</Link>
                  <p className="mt-1 text-lg text-neutral-700">{text}</p>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-3xl font-bold">Work with us remotely</h2>
            <ol className="mt-4 list-decimal space-y-3 pl-6 text-lg text-neutral-700">
              <li>Tell us what you’re building, who will use it, and what you want to improve.</li>
              <li>We’ll discuss scope, timing, and how to review progress across time zones.</li>
              <li>Review the work as it takes shape and agree on what you’ll need for launch and handover.</li>
            </ol>
            <ActionLink href={inquiryLink} className="mt-6">Start an inquiry</ActionLink>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
