import { ActionLink } from "./actionLink";

export default function About() {
  return (
    <section id="about" className="px-5 py-10 md:px-8 md:py-16">
      <div className="mx-auto grid max-w-7xl gap-7 rounded-2xl border border-black/15 bg-white/55 p-6 md:grid-cols-2 md:gap-10 md:p-10">
        <div>
          <h2 className="text-4xl font-bold leading-tight lg:text-5xl">Work directly with the team building your software</h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-neutral-700">
            Drape is a design and development team based in Malappuram, Kerala. We work remotely with clients worldwide and agree on how to share progress and review work across time zones.
          </p>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-olive">How a project starts</h3>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-lg text-neutral-700">
            <li>Share the problem you want to solve and who needs the software.</li>
            <li>Agree on the scope, priorities, and timeline with us.</li>
            <li>Review the work with Drape as it takes shape.</li>
          </ol>
          <ActionLink href="/contact" className="mt-5">Discuss your project</ActionLink>
        </div>
      </div>
    </section>
  );
}
