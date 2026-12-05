import {
  COMPARISON_ROWS,
  formatPrice,
  PLANS,
  SESSION,
  type PlanKey,
} from "./data";
import {
  Countdown,
  Curriculum,
  FaqAccordion,
  PlanChoiceButton,
  PlanSelectionProvider,
  RegistrationForm,
} from "./interactions";

function SessionHero() {
  return (
    <section className="px-5 pb-16 pt-32 md:px-8 md:pb-24 md:pt-40">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#636B2F]">
            {SESSION.name}
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            Learn Flutter by building real apps - live, hands-on, beginner
            friendly
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-700 md:text-xl">
            Learn Dart and Flutter in live online sessions, and build practical apps with guidance.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <PlanChoiceButton
              plan="premium"
              className="bg-black text-white hover:bg-neutral-800"
            >
              Join Premium
            </PlanChoiceButton>
            <PlanChoiceButton
              plan="basic"
              className="border border-black/15 bg-white/70 text-black hover:bg-white"
            >
              Start with Basic
            </PlanChoiceButton>
          </div>
          <Countdown />
        </div>
      </div>
    </section>
  );
}

function PlanCards() {
  const basicSaving = Math.round(
    ((SESSION.basic.oldPrice - SESSION.basic.price) / SESSION.basic.oldPrice) *
      100,
  );
  const premiumSaving = Math.round(
    ((SESSION.premium.oldPrice - SESSION.premium.price) /
      SESSION.premium.oldPrice) *
      100,
  );
  const upgradeDifference = SESSION.premium.price - SESSION.basic.price;

  return (
    <section id="plans" className="scroll-mt-28 px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-5 max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#636B2F]">
            Choose your plan
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Start with the right pace for you
          </h2>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          <PlanCard plan="basic" saving={basicSaving} />
          <PlanCard plan="premium" saving={premiumSaving} />
        </div>

        <p className="mx-auto mt-6 max-w-3xl rounded-xl bg-[#CFDBC2]/60 px-5 py-4 text-center text-sm leading-relaxed text-neutral-800">
          <span className="font-semibold">Upgrade path:</span> Basic students
          can upgrade to Premium after Day 2 or at the end of Day 5 by paying
          only the difference ({formatPrice(upgradeDifference)}).
        </p>
      </div>
    </section>
  );
}

function PlanCard({ plan, saving }: { plan: PlanKey; saving: number }) {
  const isPremium = plan === "premium";
  const config = SESSION[plan];
  const content = PLANS[plan];

  return (
    <article
      className={`relative flex flex-col rounded-3xl border p-6 shadow-sm md:p-8 ${
        isPremium
          ? "border-[#636B2F] bg-[#F3EEE7] ring-2 ring-[#636B2F]/15"
          : "border-black/10 bg-white/75"
      }`}
    >
      {isPremium && (
        <span className="absolute -top-3 left-6 rounded-full bg-[#636B2F] px-4 py-1 text-xs font-bold uppercase tracking-wide text-white">
          Best Value
        </span>
      )}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#636B2F]">
            {config.name}
          </p>
          <h3 className="mt-2 text-2xl font-bold">{config.days} days</h3>
        </div>

      </div>

      <p className="mt-4 min-h-14 text-lg font-semibold leading-snug">
        {content.promise}
      </p>
      <p className=" text-sm leading-relaxed text-neutral-700">
        <span className="font-semibold">Outcome:</span> {content.outcome}
      </p>

      <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="text-3xl font-bold">{formatPrice(config.price)}</span>
        <span className="text-sm text-neutral-500 line-through">
          {formatPrice(config.oldPrice)}
        </span>
        <span className="rounded-full bg-[#CFDBC2] px-2.5 py-1 text-xs font-semibold text-neutral-900">
          Save {saving}%
        </span>
      </div>

      <ul className="mt-6 space-y-3">
        {content.features.map((feature) => (
          <li key={feature} className="flex gap-2.5 text-sm leading-relaxed">
            <span aria-hidden="true" className="font-bold text-[#636B2F]">
              ✓
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {"notIncluded" in content && (
        <div className="mt-6 rounded-xl bg-black/[0.035] p-4">
          <h4 className="text-sm font-semibold text-neutral-600">
            Not included
          </h4>
          <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-neutral-500">
            {content.notIncluded.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {isPremium && (
        <p className="mt-6 rounded-xl bg-white/75 px-4 py-3 text-sm leading-relaxed text-neutral-700">
          Premium students learn Flutter widgets as the project needs them, so
          no basics are missed.
        </p>
      )}

      <div className="mt-auto pt-7">
        <PlanChoiceButton
          plan={plan}
          className={
            isPremium
              ? "bg-black text-white hover:bg-neutral-800"
              : "border border-black/15 bg-white/70 text-black hover:bg-white"
          }
        >
          {isPremium ? "Join Premium" : "Start with Basic"}
        </PlanChoiceButton>
      </div>
    </article>
  );
}

function ComparePlans() {
  return (
    <section className="px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#636B2F]">
            At a glance
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Compare the plans
          </h2>
        </div>
        <div
          className="overflow-x-auto rounded-2xl border border-black/10 bg-white"
          tabIndex={0}
          role="region"
          aria-label="Plan comparison table; scroll horizontally to see all columns"
        >
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#CFDBC2]/55">
                <th
                  scope="col"
                  className="sticky left-0 z-10 w-40 bg-[#CFDBC2] px-4 py-3 font-semibold md:w-52"
                >
                  Feature
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Basic
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Premium
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.label} className="border-t border-black/8">
                  <th
                    scope="row"
                    className="sticky left-0 z-[1] bg-[#F3EEE7] px-4 py-3 font-semibold"
                  >
                    {row.label}
                  </th>
                  <td className="px-4 py-3 text-neutral-700">
                    {row.label === "Price" && typeof row.basic === "number"
                      ? formatPrice(row.basic)
                      : row.basic}
                  </td>
                  <td className="px-4 py-3 text-neutral-700">
                    {row.label === "Price" && typeof row.premium === "number"
                      ? formatPrice(row.premium)
                      : row.premium}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-center text-xs text-neutral-500 md:hidden">
          Swipe horizontally to compare all features.
        </p>
      </div>
    </section>
  );
}

function Registration() {
  return (
    <section
      id="register"
      className="scroll-mt-24 bg-[#CFDBC2]/45 px-5 py-16 md:px-8 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="lg:pt-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#636B2F]">
            Register
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Take your next step with Flutter
          </h2>
          <p className="mt-4 leading-relaxed text-neutral-700">
            Share your details and continue the registration conversation on
            WhatsApp. No account or payment is collected on this page.
          </p>
          <p className="mt-4 text-sm font-medium text-neutral-700">
            {SESSION.mode}
          </p>
          {SESSION.dailyTime.startsWith("REPLACE") ? null : (
            <p className="mt-1 text-sm text-neutral-700">
              Daily time: {SESSION.dailyTime}
            </p>
          )}
        </div>
        <RegistrationForm />
      </div>
    </section>
  );
}

function FinalCallToAction() {
  return (
    <section className="bg-black px-5 py-14 text-white md:px-8 md:py-20">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-7 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to build with Flutter?
          </h2>
          <p className="mt-3 text-neutral-300">
            Choose a live, hands-on plan that fits your goals.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <PlanChoiceButton
            plan="premium"
            className="bg-white text-black hover:bg-neutral-200 focus-visible:outline-white"
          >
            Join Premium
          </PlanChoiceButton>
          <PlanChoiceButton
            plan="basic"
            className="border border-white/40 text-white hover:bg-white/10 focus-visible:outline-white"
          >
            Start with Basic
          </PlanChoiceButton>
        </div>
      </div>
    </section>
  );
}

export function SessionSections() {
  return (
    <PlanSelectionProvider>
      <SessionHero />
      <PlanCards />
      <Curriculum />
      <ComparePlans />
      <Registration />
      <FaqAccordion />
      <FinalCallToAction />
    </PlanSelectionProvider>
  );
}
