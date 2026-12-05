"use client";

import {
  createContext,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  FAQS,
  formatPrice,
  PLANS,
  SESSION,
  type PlanKey,
} from "./data";


type PlanSelection = {
  selectedPlan: PlanKey | "";
  setSelectedPlan: (plan: PlanKey | "") => void;
};

const PlanSelectionContext = createContext<PlanSelection | null>(null);

export function PlanSelectionProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [selectedPlan, setSelectedPlan] = useState<PlanKey | "">("");

  return (
    <PlanSelectionContext.Provider value={{ selectedPlan, setSelectedPlan }}>
      {children}
    </PlanSelectionContext.Provider>
  );
}

function usePlanSelection() {
  const context = useContext(PlanSelectionContext);
  if (!context) {
    throw new Error(
      "Plan selection components must be rendered inside PlanSelectionProvider.",
    );
  }
  return context;
}

export function PlanChoiceButton({
  plan,
  children,
  className,
}: {
  plan: PlanKey;
  children: ReactNode;
  className: string;
}) {
  const { setSelectedPlan } = usePlanSelection();

  const handleClick = () => {
    setSelectedPlan(plan);
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    document
      .getElementById("register")
      ?.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex min-h-12 items-center justify-center rounded-xl px-5 py-3 text-center font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#636B2F] ${className}`}
    >
      {children}
    </button>
  );
}

export function Countdown() {
  const [countdown, setCountdown] = useState<string | null>(null);
  const isPlaceholder = SESSION.startDate.startsWith("REPLACE");

  useEffect(() => {
    if (isPlaceholder) return;
    const target = Date.parse(SESSION.startDate);

    const updateCountdown = () => {

      const difference = target - Date.now();

      const days = Math.floor(difference / 86_400_000);
      const hours = Math.floor((difference % 86_400_000) / 3_600_000);
      const minutes = Math.floor((difference % 3_600_000) / 60_000);
      const seconds = Math.floor((difference % 60_000) / 1_000);
      setCountdown(`${days}d ${hours}h ${minutes}m ${seconds}s`);
      return true;
    };

    let interval: number | undefined;
    const initialUpdate = window.setTimeout(() => {
      if (updateCountdown()) {
        interval = window.setInterval(() => {
          if (!updateCountdown() && interval !== undefined) {
            window.clearInterval(interval);
          }
        }, 1_000);
      }
    }, 0);

    return () => {
      window.clearTimeout(initialUpdate);
      if (interval !== undefined) window.clearInterval(interval);
    };
  }, [isPlaceholder]);

  return (
    <p
      className="mt-5 text-sm font-medium text-neutral-700"
      aria-live="polite"
    >

    </p>
  );
}

export function Curriculum() {
  const [activePlan, setActivePlan] = useState<PlanKey>("basic");
  const [openDay, setOpenDay] = useState<number | null>(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const curriculum = PLANS[activePlan].curriculum;

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % 2;
    if (event.key === "ArrowLeft") nextIndex = (index + 1) % 2;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = 1;
    if (nextIndex === null) return;

    event.preventDefault();
    setActivePlan(nextIndex === 0 ? "basic" : "premium");
    setOpenDay(0);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="curriculum"
      className="scroll-mt-28 bg-white/55 px-5 py-16 md:px-8 md:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#636B2F]">
            Practical curriculum
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Learn by doing, one day at a time
          </h2>
          <p className="mt-4 text-neutral-700">
            Each 2-hour session includes 30 min concept with live coding, 60
            min hands-on lab, 20 min challenge task, and 10 min Q&amp;A.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Choose a curriculum"
          className="mb-5 grid grid-cols-2 gap-2 rounded-2xl bg-black/5 p-1.5"
        >
          {(["basic", "premium"] as const).map((plan, index) => (
            <button
              key={plan}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`curriculum-tab-${plan}`}
              aria-selected={activePlan === plan}
              aria-controls="curriculum-panel"
              tabIndex={activePlan === plan ? 0 : -1}
              onClick={() => {
                setActivePlan(plan);
                setOpenDay(0);
              }}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={`min-h-12 rounded-xl px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#636B2F] md:text-base ${
                activePlan === plan
                  ? "bg-white text-black shadow-sm"
                  : "text-neutral-600 hover:text-black"
              }`}
            >
              {plan === "basic" ? "Basic - 5 days" : "Premium - 10 days"}
            </button>
          ))}
        </div>

        <div
          id="curriculum-panel"
          role="tabpanel"
          aria-labelledby={`curriculum-tab-${activePlan}`}
          className="space-y-3"
        >
          {curriculum.map((day, index) => {
            const isOpen = openDay === index;
            const triggerId = `curriculum-${activePlan}-day-${index + 1}`;
            const panelId = `${triggerId}-panel`;

            return (
              <article
                key={`${activePlan}-${day.title}`}
                className="overflow-hidden rounded-2xl border border-black/10 bg-white"
              >
                <h3>
                  <button
                    type="button"
                    id={triggerId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenDay(isOpen ? null : index)}
                    className="flex min-h-14 w-full items-center justify-between gap-3 px-4 py-4 text-left font-semibold focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#636B2F] md:px-5"
                  >
                    <span className="flex flex-wrap items-center gap-2">
                      <span>
                        Day {index + 1}: {day.title}
                      </span>
                      {"demoDay" in day && day.demoDay && (
                        <span className="rounded-full bg-[#636B2F] px-2 py-0.5 text-xs font-medium text-white">
                          Demo Day
                        </span>
                      )}
                    </span>
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-xl text-[#636B2F]"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  hidden={!isOpen}
                  className="border-t border-black/8 px-4 py-4 text-sm leading-relaxed text-neutral-700 md:px-5"
                >
                  <p>{day.details}</p>
                  {"practice" in day && (
                    <p className="mt-2">
                      <span className="font-semibold text-neutral-900">
                        Practice:
                      </span>{" "}
                      {day.practice}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {activePlan === "premium" && (
          <p className="mt-2 text-center text-sm text-neutral-600">
            Premium students learn Flutter widgets as the project needs them,
            so no basics are missed.
          </p>
        )}
      </div>
    </section>
  );
}

type RegistrationValues = {
  name: string;
  phone: string;
  email: string;
  occupation: string;
  message: string;
};

type RegistrationErrors = Partial<
  Record<keyof RegistrationValues | "plan", string>
>;

const emptyValues: RegistrationValues = {
  name: "",
  phone: "",
  email: "",
  occupation: "",
  message: "",
};

function getPaymentLink(plan: PlanKey) {
  const link = SESSION[plan].paymentLink;
  return link.startsWith("#") || link.startsWith("REPLACE") ? null : link;
}

export function RegistrationForm() {
  const { selectedPlan, setSelectedPlan } = usePlanSelection();
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState<RegistrationErrors>({});
  const [status, setStatus] = useState("");

  const setField = (field: keyof RegistrationValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setStatus("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: RegistrationErrors = {};
    if (!values.name.trim()) nextErrors.name = "Enter your name.";
    if (!/^[6-9]\d{9}$/.test(values.phone.trim())) {
      nextErrors.phone = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!selectedPlan) nextErrors.plan = "Choose a plan.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("Please correct the highlighted fields.");
      return;
    }

    const whatsappNumber = SESSION.whatsappNumber.replace(/\D/g, "");
    if (!/^\d{11,15}$/.test(whatsappNumber)) {
      setStatus(
        "WhatsApp registration will be available once the session contact number is configured.",
      );
      return;
    }

    const planName =
      selectedPlan === "basic" ? SESSION.basic.name : SESSION.premium.name;
    const message = [
      `Hello, I would like to register for the ${SESSION.name}.`,
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Email: ${values.email.trim()}`,
      `College or occupation: ${values.occupation.trim() || "Not provided"}`,
      `Plan: ${planName}`,
      `Message: ${values.message.trim() || "Not provided"}`,
    ].join("\n");
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setStatus("WhatsApp is opening with your registration details.");
  };

  const paymentLink = selectedPlan ? getPaymentLink(selectedPlan) : null;

  return (
    <div className="rounded-3xl border border-black/10 bg-white p-5 shadow-sm md:p-8">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label
            htmlFor="session-name"
            className="mb-1.5 block text-sm font-semibold"
          >
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="session-name"
            autoComplete="name"
            value={values.name}
            onChange={(event) => setField("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "session-name-error" : undefined}
            className="min-h-12 w-full rounded-xl border border-black/15 bg-white px-3.5 py-3 outline-none focus-visible:border-[#636B2F] focus-visible:ring-2 focus-visible:ring-[#636B2F]/25"
          />
          {errors.name && (
            <p id="session-name-error" className="mt-1 text-sm text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="session-phone"
              className="mb-1.5 block text-sm font-semibold"
            >
              Indian mobile number <span aria-hidden="true">*</span>
            </label>
            <input
              id="session-phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={10}
              value={values.phone}
              onChange={(event) => setField("phone", event.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "session-phone-error" : undefined}
              className="min-h-12 w-full rounded-xl border border-black/15 bg-white px-3.5 py-3 outline-none focus-visible:border-[#636B2F] focus-visible:ring-2 focus-visible:ring-[#636B2F]/25"
            />
            {errors.phone && (
              <p id="session-phone-error" className="mt-1 text-sm text-red-700">
                {errors.phone}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="session-email"
              className="mb-1.5 block text-sm font-semibold"
            >
              Email <span aria-hidden="true">*</span>
            </label>
            <input
              id="session-email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(event) => setField("email", event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "session-email-error" : undefined}
              className="min-h-12 w-full rounded-xl border border-black/15 bg-white px-3.5 py-3 outline-none focus-visible:border-[#636B2F] focus-visible:ring-2 focus-visible:ring-[#636B2F]/25"
            />
            {errors.email && (
              <p id="session-email-error" className="mt-1 text-sm text-red-700">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="session-occupation"
            className="mb-1.5 block text-sm font-semibold"
          >
            College or occupation
          </label>
          <input
            id="session-occupation"
            autoComplete="organization-title"
            value={values.occupation}
            onChange={(event) => setField("occupation", event.target.value)}
            className="min-h-12 w-full rounded-xl border border-black/15 bg-white px-3.5 py-3 outline-none focus-visible:border-[#636B2F] focus-visible:ring-2 focus-visible:ring-[#636B2F]/25"
          />
        </div>

        <div>
          <label
            htmlFor="session-plan"
            className="mb-1.5 block text-sm font-semibold"
          >
            Plan <span aria-hidden="true">*</span>
          </label>
          <select
            id="session-plan"
            value={selectedPlan}
            onChange={(event) =>
              setSelectedPlan(event.target.value as PlanKey | "")
            }
            aria-invalid={Boolean(errors.plan)}
            aria-describedby={errors.plan ? "session-plan-error" : undefined}
            className="min-h-12 w-full rounded-xl border border-black/15 bg-white px-3.5 py-3 outline-none focus-visible:border-[#636B2F] focus-visible:ring-2 focus-visible:ring-[#636B2F]/25"
          >
            <option value="">Select a plan</option>
            <option value="basic">
              {SESSION.basic.name} - {formatPrice(SESSION.basic.price)}
            </option>
            <option value="premium">
              {SESSION.premium.name} - {formatPrice(SESSION.premium.price)}
            </option>
          </select>
          {errors.plan && (
            <p id="session-plan-error" className="mt-1 text-sm text-red-700">
              {errors.plan}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="session-message"
            className="mb-1.5 block text-sm font-semibold"
          >
            Optional message
          </label>
          <textarea
            id="session-message"
            rows={3}
            value={values.message}
            onChange={(event) => setField("message", event.target.value)}
            className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-3 outline-none focus-visible:border-[#636B2F] focus-visible:ring-2 focus-visible:ring-[#636B2F]/25"
          />
        </div>

        <button
          type="submit"
          className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-black px-5 py-3 font-semibold text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#636B2F]"
        >
          Continue with WhatsApp
        </button>

        {status && (
          <p role="status" aria-live="polite" className="text-sm text-neutral-700">
            {status}
          </p>
        )}

        {selectedPlan &&
          (paymentLink ? (
            <a
              href={paymentLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-[#636B2F] px-5 py-3 text-center font-semibold text-[#4c5523] transition-colors hover:bg-[#CFDBC2]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#636B2F]"
            >
              Pay for {SESSION[selectedPlan].name}
            </a>
          ) : (
            <p className="text-center text-sm text-neutral-500">
              Payment link coming soon.
            </p>
          ))}
      </form>
    </div>
  );
}

export function FaqAccordion() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section id="faq" className="scroll-mt-28 px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#636B2F]">
            FAQs
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            A few things to know
          </h2>
        </div>
        <div className="space-y-3">
          {FAQS.map((faq, index) => {
            const isOpen = openFaq === index;
            const questionId = `session-faq-question-${index}`;
            const answerId = `session-faq-answer-${index}`;
            return (
              <article
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-black/10 bg-white"
              >
                <h3>
                  <button
                    id={questionId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex min-h-14 w-full items-center justify-between gap-4 px-4 py-4 text-left font-semibold focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#636B2F] md:px-5"
                  >
                    {faq.question}
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-xl text-[#636B2F]"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  hidden={!isOpen}
                  className="border-t border-black/8 px-4 py-4 text-sm leading-relaxed text-neutral-700 md:px-5"
                >
                  {faq.answer}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
