import Image from "next/image";
import { IconArrowRight } from "@tabler/icons-react";

const team = [
  {
    name: "Mohammed Muflih",
    role: "App Developer · Web Developer",
    image: "/muflih-photo.png",
    profile: "https://muflih.drapelive.in/",
  },
  {
    name: "Mohammed Fahad",
    role: "Designer · Web Developer",
    image: "/fahad-photo.png",
    profile: "https://justfahad.me/",
  },
];

export default function TeamSection() {
  return (
    <section id="team" className="px-5 py-10 md:px-8 md:py-16">
      <div className="mx-auto max-w-7xl rounded-2xl bg-sage p-6 md:p-10">
        <h2 className="mb-7 text-4xl font-bold lg:text-5xl">The team</h2>
        <ul className="grid gap-6 sm:grid-cols-2 md:gap-8">
          {team.map(({ name, role, image, profile }) => (
            <li key={name} className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <Image src={image} alt="" width={480} height={480} sizes="(min-width: 768px) 128px, 96px" className="size-24 rounded-xl object-cover md:size-32" />
              <div>
                <h3 className="text-2xl font-bold leading-tight">{name}</h3>
                <p className="mt-1 text-neutral-700">{role}</p>
                <a href={profile} aria-label={`View ${name}’s profile`} className="inline-flex min-h-11 items-center gap-1 font-bold underline underline-offset-4">
                  View profile <IconArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
