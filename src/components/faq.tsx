import { IconPlus } from "@tabler/icons-react";
import { ActionLink } from "./actionLink";

const faqs = [
  {
    question: "What does Drape build?",
    answer: "We build custom software for business operations, websites that help buyers understand your offer, and mobile apps for iOS and Android.",
  },
  {
    question: "Can you work with our team remotely?",
    answer: "Yes. Our team is based in Kerala, India and works with businesses worldwide. We’ll agree on communication and review times that work across time zones.",
  },
  {
    question: "How do you estimate cost and timing?",
    answer: "We start with the problem, the people using the software, and the scope you need. From there we can discuss what belongs in the first release, estimate the work, and identify ongoing costs such as hosting.",
  },
  {
    question: "Can you help with a specific workflow or an existing system?",
    answer: "Tell us what your team uses today, what gets in the way, and what needs to connect. We can review what’s possible and discuss whether a new tool or an integration fits the job.",
  },
  {
    question: "What should I include in my inquiry?",
    answer: "A short description of your business, who will use the software, and what you want to improve is enough to start. Include any deadlines or constraints you already know.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="px-5 py-10 md:px-8 md:py-16">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-7 text-center text-4xl font-bold md:mb-10 lg:text-5xl">Frequently asked questions</h2>
        <div className="space-y-3">
          {faqs.map(({ question, answer }) => (
            <details key={question} name="drape-faq" className="group rounded-xl border border-neutral-800">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-[11px] px-5 py-4 text-lg font-medium text-black transition-colors hover:bg-neutral-800 hover:text-white group-open:rounded-b-none [&::-webkit-details-marker]:hidden">
                {question}
                <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full border border-neutral-700 text-current motion-safe:transition-transform group-open:rotate-45">
                  <IconPlus size={16} />
                </span>
              </summary>
              <p className="px-5 pb-4 text-lg leading-relaxed text-neutral-700">{answer}</p>
            </details>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-sage p-6">
          <h3 className="text-2xl font-bold">Have a project in mind?</h3>
          <ActionLink href="/contact">Discuss your project</ActionLink>
        </div>
      </div>
    </section>
  );
}
