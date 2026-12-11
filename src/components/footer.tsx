import Image from "next/image";
import Link from "next/link";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/lib/site";
import { services } from "@/lib/services";

export default function Footer() {
  return (
    <footer className="bg-black px-5 py-9 text-white md:px-8 md:py-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-7 min-[540px]:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" aria-label="Drape home" className="inline-flex min-h-11 items-center">
              <Image src="/drape-logo-white.svg" alt="" width={40} height={40} />
            </Link>
            <p className="mt-2 text-neutral-300">Based in Kerala, India.<br />Working with businesses worldwide.</p>
          </div>

          <nav aria-label="Services" className="flex flex-col items-start">
            <h2 className="text-lg font-bold">Services</h2>
            {services.map(({ slug, name }) => (
              <Link key={slug} href={`/services/${slug}`} className="flex min-h-11 items-center text-neutral-300 hover:text-white hover:underline">{name}</Link>
            ))}
          </nav>

          <nav aria-label="Company" className="flex flex-col items-start">
            <h2 className="text-lg font-bold">Company</h2>
            <Link href="/#projects" className="flex min-h-11 items-center text-neutral-300 hover:text-white hover:underline">Our work</Link>
            <Link href="/#about" className="flex min-h-11 items-center text-neutral-300 hover:text-white hover:underline">About Drape</Link>
            <Link href="/#team" className="flex min-h-11 items-center text-neutral-300 hover:text-white hover:underline">The team</Link>
          </nav>

          <div className="flex min-w-0 flex-col items-start">
            <h2 className="text-lg font-bold">Get in touch</h2>
            <Link href="/contact" className="flex min-h-11 items-center text-neutral-300 hover:text-white hover:underline">Discuss your project</Link>
            <a href={`mailto:${CONTACT_EMAIL}`} className="flex min-h-11 max-w-full items-center break-all text-neutral-300 hover:text-white hover:underline">{CONTACT_EMAIL}</a>
            <a href={SOCIAL_LINKS[0]} className="flex min-h-11 items-center text-neutral-300 hover:text-white hover:underline">Instagram</a>
          </div>
        </div>
        <p className="mt-6 border-t border-white/15 pt-5 text-sm text-neutral-400">© {new Date().getFullYear()} Drape</p>
      </div>
    </footer>
  );
}
