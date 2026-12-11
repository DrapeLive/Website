"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { IconChevronDown, IconMenu2, IconX } from "@tabler/icons-react";
import { services } from "@/lib/services";
import { ActionLink } from "./actionLink";

const navigation = [
  { href: "/#projects", label: "Projects" },
  { href: "/#faq", label: "FAQs" },
  { href: "/#about", label: "About" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-background"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuToggle.current?.focus();
        }
      }}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-4 py-3 md:flex md:justify-between md:gap-4 md:px-8 md:py-4">
        <button
          ref={menuToggle}
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="grid size-11 place-items-center justify-self-start rounded-lg transition-colors hover:bg-black/5 md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? <IconX size={22} aria-hidden="true" /> : <IconMenu2 size={22} aria-hidden="true" />}
        </button>

        <Link href="/" aria-label="Drape home" className="grid size-11 shrink-0 place-items-center rounded-lg" onClick={() => setMenuOpen(false)}>
          <Image src="/drape-logo.svg" alt="" className="size-8 md:size-10" width={40} height={40} />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-4 md:flex lg:gap-7">
          <details
            className="group relative"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape" && event.currentTarget.open) {
                event.currentTarget.open = false;
                event.currentTarget.querySelector("summary")?.focus();
              }
            }}
          >
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1 rounded-md px-2 text-lg hover:underline [&::-webkit-details-marker]:hidden">
              Services <IconChevronDown size={16} aria-hidden="true" className="group-open:rotate-180" />
            </summary>
            <ul className="absolute left-0 top-full w-56 rounded-xl border border-black/15 bg-background p-2 shadow-lg">
              {services.map(({ slug, name }) => (
                <li key={slug}>
                  <Link
                    href={`/services/${slug}`}
                    className="flex min-h-11 items-center rounded-md px-3 hover:bg-sage"
                    onClick={(event) => {
                      const details = event.currentTarget.closest("details");
                      if (details) {
                        details.open = false;
                        details.querySelector("summary")?.focus();
                      }
                    }}
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
          {navigation.map(({ href, label }) => (
            <Link key={href} href={href} className="flex min-h-11 items-center rounded-md px-2 text-lg hover:underline">{label}</Link>
          ))}
        </nav>

        <ActionLink
          href="/contact"
          aria-label="Contact Drape"
          className="justify-self-end"
          compact
          onClick={() => setMenuOpen(false)}
        >
          Contact<span className="hidden md:inline"> Drape</span>
        </ActionLink>
      </div>

      <nav id="mobile-menu" aria-label="Mobile navigation" hidden={!menuOpen} className="max-h-[calc(100dvh-4.25rem)] overflow-y-auto border-t border-black/10 px-5 pb-4 pt-2 md:hidden">
        <Link href="/#services" onClick={() => setMenuOpen(false)} className="flex min-h-11 items-center font-bold hover:underline">Services</Link>
        <ul className="border-b border-black/10 pb-2 pl-4">
          {services.map(({ slug, name }) => (
            <li key={slug}>
              <Link href={`/services/${slug}`} onClick={() => setMenuOpen(false)} className="flex min-h-11 items-center hover:underline">{name}</Link>
            </li>
          ))}
        </ul>
        {navigation.map(({ href, label }) => (
          <Link key={href} href={href} onClick={() => setMenuOpen(false)} className="flex min-h-11 items-center border-b border-black/10 hover:underline">{label}</Link>
        ))}
      </nav>
    </header>
  );
}
