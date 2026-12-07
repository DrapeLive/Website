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
import { QRCodeSVG } from "qrcode.react";
import {
  formatPrice,
  PAYMENT,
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

const PAYMENT_STORAGE_KEY = "drape:pending-payment";
const PAYMENT_TTL_MS = 30 * 60 * 1_000;
const UPI_ID_PATTERN = /^[a-zA-Z0-9.\-_]{2,}@[a-zA-Z]{2,}$/;

type PendingPayment = {
  plan: PlanKey;
  reference: string;
  startedAt: number;
};

function createReference() {
  return `DRAPE${Date.now().toString(36).toUpperCase()}`;
}

export function buildUpiUri(plan: PlanKey, reference = createReference()) {
  const params: Record<string, string> = {
    pa: PAYMENT.upiId,
    pn: PAYMENT.payeeName,
    am: SESSION[plan].price.toFixed(2),
    cu: "INR",
    tn: `Drape ${SESSION[plan].name} - Flutter session`,
    tr: reference,
  };

  const query = Object.entries(params)
    .map(
      ([key, value]) =>
        // Keep "@" in the VPA readable for older UPI apps.
        `${key}=${encodeURIComponent(value).replace(/%40/g, "@")}`,
    )
    .join("&");

  return `upi://pay?${query}`;
}

function readPendingPayment(): PendingPayment | null {
  try {
    const raw = window.sessionStorage.getItem(PAYMENT_STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<PendingPayment>;
    if (parsed.plan !== "basic" && parsed.plan !== "premium") return null;
    if (typeof parsed.reference !== "string") return null;
    if (
      typeof parsed.startedAt !== "number" ||
      Date.now() - parsed.startedAt > PAYMENT_TTL_MS
    ) {
      window.sessionStorage.removeItem(PAYMENT_STORAGE_KEY);
      return null;
    }

    return {
      plan: parsed.plan,
      reference: parsed.reference,
      startedAt: parsed.startedAt,
    };
  } catch {
    return null;
  }
}

function writePendingPayment(payment: PendingPayment) {
  try {
    window.sessionStorage.setItem(
      PAYMENT_STORAGE_KEY,
      JSON.stringify(payment),
    );
  } catch {
    // Storage can be unavailable in private mode; the flow still works.
  }
}

function clearPendingPayment() {
  try {
    window.sessionStorage.removeItem(PAYMENT_STORAGE_KEY);
  } catch {
    // Ignore storage errors.
  }
}

function isMobileUpiDevice() {
  const userAgent = navigator.userAgent;
  if (/android|iphone|ipod/i.test(userAgent)) return true;
  // iPadOS reports itself as a Mac; touch points reveal the difference.
  return /macintosh/i.test(userAgent) && navigator.maxTouchPoints > 1;
}

type PaymentContextValue = {
  startPayment: (plan: PlanKey) => void;
};

const PaymentContext = createContext<PaymentContextValue | null>(null);

function usePayment() {
  const context = useContext(PaymentContext);
  if (!context) {
    throw new Error(
      "Payment components must be rendered inside PaymentProvider.",
    );
  }
  return context;
}

export function PaymentProvider({ children }: { children: ReactNode }) {
  const [pending, setPending] = useState<PendingPayment | null>(null);
  const [dialog, setDialog] = useState<"qr" | "complete" | null>(null);
  const [notice, setNotice] = useState("");

  // Restore the popup after a reload or when the customer returns from the
  // UPI app. The initial restore runs after hydration to avoid a mismatch.
  useEffect(() => {
    const revealPendingPayment = () => {
      if (document.visibilityState !== "visible") return;
      const stored = readPendingPayment();
      if (!stored) return;
      setPending(stored);
      setDialog("complete");
    };

    const timer = window.setTimeout(revealPendingPayment, 0);
    document.addEventListener("visibilitychange", revealPendingPayment);
    window.addEventListener("focus", revealPendingPayment);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", revealPendingPayment);
      window.removeEventListener("focus", revealPendingPayment);
    };
  }, []);

  const startPayment = (plan: PlanKey) => {
    if (!UPI_ID_PATTERN.test(PAYMENT.upiId)) {
      setNotice(
        "Online payment is not configured yet. Please contact us on WhatsApp to complete your registration.",
      );
      return;
    }

    const payment: PendingPayment = {
      plan,
      reference: createReference(),
      startedAt: Date.now(),
    };
    writePendingPayment(payment);
    setPending(payment);
    setDialog(null);
    setNotice("");

    if (isMobileUpiDevice()) {
      window.location.href = buildUpiUri(plan, payment.reference);

      // If no UPI app took over, fall back to the QR/UPI ID dialog.
      const fallbackTimer = window.setTimeout(() => {
        if (document.visibilityState === "visible") setDialog("qr");
      }, 2_500);
      const cancelFallback = () => window.clearTimeout(fallbackTimer);
      document.addEventListener("visibilitychange", cancelFallback, {
        once: true,
      });
      return;
    }

    setDialog("qr");
  };

  const closeDialog = () => {
    clearPendingPayment();
    setPending(null);
    setDialog(null);
  };

  return (
    <PaymentContext.Provider value={{ startPayment }}>
      {children}
      {dialog === "qr" && pending && (
        <UpiPaymentDialog
          payment={pending}
          onClose={closeDialog}
          onComplete={() => setDialog("complete")}
        />
      )}
      {dialog === "complete" && pending && (
        <PaymentCompleteDialog
          payment={pending}
          onClose={closeDialog}
          onRetry={() => startPayment(pending.plan)}
        />
      )}
      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-md items-start gap-3 rounded-2xl bg-black px-5 py-4 text-sm text-white shadow-xl"
        >
          <p className="flex-1">{notice}</p>
          <button
            type="button"
            onClick={() => setNotice("")}
            aria-label="Dismiss message"
            className="shrink-0 rounded-md px-2 py-0.5 text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            ×
          </button>
        </div>
      )}
    </PaymentContext.Provider>
  );
}

function DialogShell({
  titleId,
  onClose,
  children,
}: {
  titleId: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-4 sm:items-center"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-3xl bg-white p-6 text-left shadow-2xl md:p-7"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close payment dialog"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-xl text-neutral-500 transition-colors hover:bg-black/5 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#636B2F]"
        >
          ×
        </button>
        {children}
      </div>
    </div>
  );
}

function UpiPaymentDialog({
  payment,
  onClose,
  onComplete,
}: {
  payment: PendingPayment;
  onClose: () => void;
  onComplete: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const plan = SESSION[payment.plan];
  const upiUri = buildUpiUri(payment.plan, payment.reference);

  const copyUpiId = async () => {
    try {
      await navigator.clipboard.writeText(PAYMENT.upiId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2_000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <DialogShell titleId="upi-payment-title" onClose={onClose}>
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#636B2F]">
        UPI payment
      </p>
      <h2 id="upi-payment-title" className="mt-2 pr-8 text-2xl font-bold">
        Pay {formatPrice(plan.price)} for {plan.name}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-neutral-600">
        Scan this QR with Google Pay, PhonePe, Paytm, or any UPI app to pay
        directly to our UPI account.
      </p>

      <div className="mt-5 flex flex-col items-center gap-3 rounded-2xl border border-black/10 bg-white p-5">
        <QRCodeSVG
          value={upiUri}
          size={208}
          level="M"
          bgColor="#FFFFFF"
          fgColor="#111111"
          title={`UPI QR code for the ${plan.name} plan`}
        />
        <div className="flex w-full items-center justify-between gap-3 rounded-xl bg-[#F3EEE7] px-3.5 py-2.5">
          <span className="truncate text-sm font-medium text-neutral-800">
            {PAYMENT.upiId}
          </span>
          <button
            type="button"
            onClick={copyUpiId}
            className="shrink-0 rounded-lg border border-[#636B2F]/40 px-3 py-1 text-xs font-semibold text-[#4c5523] transition-colors hover:bg-[#CFDBC2]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#636B2F]"
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>

      <ol className="mt-5 space-y-1.5 text-sm text-neutral-700">
        <li>1. Scan the QR or copy the UPI ID.</li>
        <li>2. Enter {formatPrice(plan.price)} and complete the payment.</li>
        <li>3. Enter your UPI PIN in your UPI app.</li>
      </ol>

      <a
        href={upiUri}
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-black px-5 py-3 font-semibold text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#636B2F]"
      >
        Open UPI app
      </a>
      <button
        type="button"
        onClick={onComplete}
        className="mt-3 inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-[#636B2F] px-5 py-3 font-semibold text-[#4c5523] transition-colors hover:bg-[#CFDBC2]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#636B2F]"
      >
        I&apos;ve completed the payment
      </button>
    </DialogShell>
  );
}

function PaymentCompleteDialog({
  payment,
  onClose,
  onRetry,
}: {
  payment: PendingPayment;
  onClose: () => void;
  onRetry: () => void;
}) {
  const plan = SESSION[payment.plan];
  const message = [
    "Hello Drape, I have completed the payment for the Flutter session.",
    `Plan: ${plan.name}`,
    `Amount: ${formatPrice(plan.price)}`,
    "Attaching my payment screenshot.",
  ].join("\n");
  const whatsappUrl = `https://wa.me/${PAYMENT.whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <DialogShell titleId="payment-complete-title" onClose={onClose}>
      <span
        aria-hidden="true"
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#CFDBC2] text-2xl text-[#4c5523]"
      >
        ✓
      </span>
      <h2
        id="payment-complete-title"
        className="mt-4 pr-8 text-2xl font-bold"
      >
        Payment complete?
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-neutral-700">
        If you have completed the payment, send your payment screenshot to our
        WhatsApp chat. We will verify it and share your session access.
      </p>

      <dl className="mt-5 space-y-2 rounded-2xl bg-[#F3EEE7] p-4 text-sm">
        <div className="flex justify-between gap-3">
          <dt className="text-neutral-600">Plan</dt>
          <dd className="font-semibold">{plan.name}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-neutral-600">Amount</dt>
          <dd className="font-semibold">{formatPrice(plan.price)}</dd>
        </div>
      </dl>


      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        onClick={onClose}
        className="mt-3 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#25D366] px-5 py-3 text-center font-semibold text-white transition-colors hover:bg-[#1ebe5b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#636B2F]"
      >
        Send payment screenshot on WhatsApp
      </a>
      <button
        type="button"
        onClick={onRetry}
        className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold text-neutral-600 transition-colors hover:bg-black/5 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#636B2F]"
      >
        Payment failed? Try again
      </button>
    </DialogShell>
  );
}

export function PayButton({
  plan,
  children,
  className,
}: {
  plan: PlanKey;
  children: ReactNode;
  className: string;
}) {
  const { startPayment } = usePayment();

  return (
    <button
      type="button"
      onClick={() => startPayment(plan)}
      className={`inline-flex min-h-12 items-center justify-center rounded-xl px-5 py-3 text-center font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#636B2F] ${className}`}
    >
      {children}
    </button>
  );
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
      .getElementById("plans")
      ?.scrollIntoView({
        behavior: reducedMotion ? "instant" : "smooth",
      });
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

        {selectedPlan && (
          <PayButton
            plan={selectedPlan}
            className="border border-[#636B2F] text-[#4c5523] hover:bg-[#CFDBC2]/50"
          >
            Pay {formatPrice(SESSION[selectedPlan].price)} for{" "}
            {SESSION[selectedPlan].name}
          </PayButton>
        )}
      </form>
    </div>
  );
}
