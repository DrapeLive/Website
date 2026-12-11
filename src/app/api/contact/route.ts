import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { parseCampaign } from "@/lib/campaign";
import { isEmail, validateInquiry } from "@/lib/contact";
import { findService } from "@/lib/services";

const deliveryError = "We couldn’t send your message. Please try again or email Drape directly.";

function trimField(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  const payload = body as Record<string, unknown>;
  if (trimField(payload.website)) {
    return NextResponse.json({ message: "Message received." });
  }

  const inquiry = {
    fullName: trimField(payload.fullName),
    contact: trimField(payload.contact),
    message: trimField(payload.message),
  };
  const errors = validateInquiry(inquiry);
  if (Object.keys(errors).length) {
    return NextResponse.json({ message: "Check the highlighted fields.", errors }, { status: 400 });
  }

  const { EMAIL_HOST, EMAIL_PORT, EMAIL_SECURE, EMAIL_USER, EMAIL_PASS, RECIPIENT_EMAIL } = process.env;
  const port = Number(EMAIL_PORT || 587);
  if (!EMAIL_HOST || !EMAIL_USER || !EMAIL_PASS || !RECIPIENT_EMAIL ||
      !Number.isInteger(port) || port < 1 || port > 65535) {
    console.error("Contact email configuration is missing or invalid.");
    return NextResponse.json({ message: deliveryError }, { status: 503 });
  }

  const { fullName, contact, message } = inquiry;
  const service = findService(payload.service);
  const campaign = parseCampaign(payload.campaign);
  const transporter = nodemailer.createTransport({
    host: EMAIL_HOST,
    port,
    secure: EMAIL_SECURE === "true",
    auth: { user: EMAIL_USER, pass: EMAIL_PASS },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
  });

  try {
    const result = await transporter.sendMail({
      from: EMAIL_USER,
      to: RECIPIENT_EMAIL,
      replyTo: isEmail(contact) ? { address: contact, name: "" } : undefined,
      subject: service ? "New Drape inquiry — " + service.name : "New Drape project inquiry",
      text: [
        "Name: " + (fullName || "Not provided"),
        "Contact: " + contact,
        ...(service ? ["Service: " + service.name] : []),
        ...Object.entries(campaign).map(([key, value]) => key + ": " + value),
        "",
        "Project description",
        message,
      ].join("\n"),
    });
    if (!result.accepted.length) {
      throw new Error("SMTP did not accept the inquiry.");
    }
    if (result.rejected.length) console.error("Contact email was rejected by one or more recipients.");
    return NextResponse.json({ message: "Message received." });
  } catch (error) {
    const code = error instanceof Error && "code" in error ? error.code : undefined;
    console.error("Contact email delivery failed.", code);
    return NextResponse.json({ message: deliveryError }, { status: 502 });
  } finally {
    transporter.close();
  }
}
