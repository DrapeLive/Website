"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { IconAlertCircle, IconCheck, IconLoader2, IconSend } from "@tabler/icons-react";
import { CAMPAIGN_STORAGE_KEY, parseCampaign, readCampaign } from "@/lib/campaign";
import { CONTACT_LIMITS, validateInquiry, type InquiryErrors } from "@/lib/contact";
import { services, type Service } from "@/lib/services";
import { CONTACT_EMAIL } from "@/lib/site";
import { ActionLink } from "./actionLink";

const inputClassName =
  "w-full rounded-xl border border-black/25 bg-[#faf8f5] px-4 py-3 text-base text-neutral-900 placeholder:text-neutral-600 aria-invalid:border-red-700 disabled:opacity-60";

const labelClassName = "mb-2 block text-base font-semibold text-neutral-900";

function campaignForSubmission() {
  const params = new URLSearchParams(window.location.search);
  const current = readCampaign((key) => params.get(key));
  if (Object.keys(current).length) return current;

  try {
    const stored = window.sessionStorage.getItem(CAMPAIGN_STORAGE_KEY);
    return stored ? parseCampaign(JSON.parse(stored)) : {};
  } catch {
    return {};
  }
}

export default function ContactForm({ service }: { service?: Service["slug"] }) {
  const pending = useRef(false);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [deliveryError, setDeliveryError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (submitted) confirmation.current?.focus();
  }, [submitted]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const inquiry = {
      fullName: String(data.get("fullName") ?? "").trim(),
      contact: String(data.get("contact") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };

    function showErrors(nextErrors: InquiryErrors) {
      setErrors(nextErrors);
      const firstField = Object.keys(nextErrors)[0];
      if (firstField) {
        const field = form.elements.namedItem(firstField);
        if (field instanceof HTMLElement) requestAnimationFrame(() => field.focus());
      }
    }

    setDeliveryError("");
    const validationErrors = validateInquiry(inquiry);
    showErrors(validationErrors);
    if (Object.keys(validationErrors).length) return;

    pending.current = true;
    setLoading(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...inquiry,
          service: data.get("service"),
          website: data.get("website"),
          campaign: campaignForSubmission(),
        }),
      });
      if (response.ok) {
        setSubmitted(true);
      } else if (response.status === 400) {
        const result: { errors?: InquiryErrors } = await response.json();
        if (result.errors && Object.keys(result.errors).length) {
          showErrors(result.errors);
        } else {
          setDeliveryError("We couldn’t send your message. Please try again.");
        }
      } else {
        setDeliveryError("We couldn’t send your message. Please try again.");
      }
    } catch {
      setDeliveryError("We couldn’t reach the server. Check your connection and try again.");
    } finally {
      pending.current = false;
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-xl rounded-2xl border border-black/10 bg-white p-5 shadow-[0_24px_70px_-40px_rgba(23,23,23,0.45)] sm:p-8 lg:mx-0">
      {submitted ? (
        <div className="flex min-h-88 flex-col items-center justify-center text-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-sage" aria-hidden="true">
            <IconCheck size={36} />
          </span>
          <h2 ref={confirmation} tabIndex={-1} className="mt-5 text-3xl font-bold">Message sent</h2>
          <p className="mt-2 max-w-sm text-lg text-neutral-700">Thanks for sharing your project. We’ll reply using the contact details you provided.</p>
          <ActionLink href="/#projects" variant="secondary" className="mt-6">Explore our work</ActionLink>
        </div>
      ) : (
        <form action="/api/contact" method="post" onSubmit={handleSubmit} noValidate className="space-y-5" aria-labelledby="inquiry-heading" aria-busy={loading}>
          <h2 id="inquiry-heading" className="text-2xl font-bold">Send a project inquiry</h2>
          {deliveryError && (
            <div role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-800">
              <IconAlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
              <div>{deliveryError} You can also <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold underline">email Drape directly</a>.</div>
            </div>
          )}

          <div>
            <label htmlFor="fullName" className={labelClassName}>Name <span className="font-normal text-neutral-600">(optional)</span></label>
            <input id="fullName" name="fullName" autoComplete="name" maxLength={CONTACT_LIMITS.fullName} className={inputClassName} disabled={loading}
              aria-invalid={Boolean(errors.fullName)} aria-describedby={errors.fullName ? "name-error" : undefined} />
            {errors.fullName && <p id="name-error" className="mt-1 text-sm text-red-800">{errors.fullName}</p>}
          </div>

          <div>
            <label htmlFor="contact" className={labelClassName}>Email address or phone number</label>
            <input id="contact" name="contact" autoCapitalize="none" spellCheck={false} maxLength={CONTACT_LIMITS.contact}
              className={inputClassName} required disabled={loading} aria-invalid={Boolean(errors.contact)}
              aria-describedby={errors.contact ? "contact-error" : undefined} />
            {errors.contact && <p id="contact-error" className="mt-1 text-sm text-red-800">{errors.contact}</p>}
          </div>

          <div>
            <label htmlFor="service" className={labelClassName}>Service <span className="font-normal text-neutral-600">(optional)</span></label>
            <select id="service" name="service" defaultValue={service ?? ""} className={inputClassName} disabled={loading}>
              <option value="">Select a service</option>
              {services.map(({ name, slug }) => <option key={slug} value={slug}>{name}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="message" className={labelClassName}>What would you like to build?</label>
            <textarea id="message" name="message" rows={4} maxLength={CONTACT_LIMITS.message}
              placeholder="Describe the problem, who will use it, and any timeline you have in mind."
              className={`${inputClassName} resize-y`} required disabled={loading}
              aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} />
            {errors.message && <p id="message-error" className="mt-1 text-sm text-red-800">{errors.message}</p>}
          </div>

          <div hidden>
            <label htmlFor="website">Leave this field blank</label>
            <input id="website" name="website" tabIndex={-1} autoComplete="off" />
          </div>

          <button type="submit" disabled={loading} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-black px-6 py-3 text-base font-medium text-white transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
            {loading ? "Sending…" : "Send inquiry"}
            {loading ? <IconLoader2 size={18} className="motion-safe:animate-spin" aria-hidden="true" /> : <IconSend size={18} aria-hidden="true" />}
          </button>
        </form>
      )}
    </div>
  );
}
