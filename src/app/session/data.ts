export const SESSION = {
  name: "Flutter App Development Session",
  startDate: "REPLACE_START_DATE",
  dailyTime: "REPLACE_DAILY_TIME",
  mode: "Live online (Google Meet)",
  whatsappNumber: "919605123704",
  contactEmail: "REPLACE_EMAIL",
  refundPolicy: "REPLACE_REFUND_POLICY",
  basic: {
    name: "Basic",
    days: 5,
    price: 199,
    oldPrice: 349,
  },
  premium: {
    name: "Premium",
    days: 10,
    price: 499,
    oldPrice: 999,
    seats: 20,
  },
  seatsLeftPremium: 20,
} as const;

// Payments are collected directly through UPI (no payment gateway).
// Replace upiId with the VPA registered in your own UPI app (for example
// 9605123704@ybl or 9605123704@okaxis). Test with a small amount first.
export const PAYMENT = {
  upiId: "9605123704@upi",
  payeeName: "Drape",
  whatsappNumber: "919605123704",
  whatsappDisplay: "+91 96051 23704",
} as const;

export type PlanKey = "basic" | "premium";

export const PLANS = {
  basic: {
    promise: "Learn Dart and Flutter fundamentals",
    outcome: "Solid Dart basics + Flutter basics + one guided mini app.",
    features: [
      "All 5 live sessions",
      "Daily practice tasks (self-checked)",
      "Guided mini app on Day 5",
      "Group chat support (reply in 24-48 hours)",
      "Recordings for 10 days (streaming only)",
      "Day-wise source code",
      "Participation certificate",
      "Community group for 1 month",
      "Open seats",
    ],
    notIncluded: [
      "Firebase",
      "State management (Provider)",
      "Full project",
      "Play Store publishing",
      "Code review",
      "1-to-1 session",
    ],
    curriculum: [
      {
        title: "Dart basics I",
        details:
          "Variables, data types, operators, if/else, and loops.",
        practice: "8-10 small programs (calculator logic, patterns).",
        shared: true,
      },
      {
        title: "Dart basics II",
        details:
          "Functions, lists, maps, null safety, classes, and objects.",
        practice: "Student marks manager, shopping-list logic.",
        shared: true,
      },
      {
        title: "Flutter start",
        details:
          "Setup, project structure, hot reload, and core widgets (Text, Container, Row, Column, Image).",
        practice: "Profile card UI.",
      },
      {
        title: "Flutter layouts",
        details:
          "ListView, GridView, styling, StatefulWidget, and setState.",
        practice: "Product grid + counter app.",
      },
      {
        title: "Navigation + mini app",
        details:
          "Multiple screens, simple forms, and running on a real device.",
        practice: "Guided mini app (to-do or calculator) + recap.",
      },
    ],
  },
  premium: {
    promise: "Build and publish your own Flutter app",
    outcome:
      "Dart basics + Flutter + one complete app (Expense Tracker) with login and cloud database, plus Play Store publishing knowledge.",
    features: [
      "All 10 live sessions",
      "Daily tasks mentor-reviewed with feedback",
      "Full Expense Tracker project (own idea allowed)",
      "Code review 2 rounds (limit)",
      "Priority chat (reply in 6-8 hours) plus one private 1-to-1 session of 30 minutes (limit)",
      "Recordings for 90 days, downloadable",
      "Complete project source code",
      "Completion + project certificate",
      "Lifetime community access",
      "Resume and GitHub guidance",
      "Limited seats",
    ],
    curriculum: [
      {
        title: "Dart basics I",
        details:
          "Variables, data types, operators, if/else, and loops.",
        practice: "8-10 small programs (calculator logic, patterns).",
        shared: true,
      },
      {
        title: "Dart basics II",
        details:
          "Functions, lists, maps, null safety, classes, and objects.",
        practice: "Student marks manager, shopping-list logic.",
        shared: true,
      },
      {
        title: "Dart OOP in depth",
        details: "OOP in depth, async/await, and Futures.",
        practice: "Bank account class, simulated API call.",
      },
      {
        title: "Flutter setup + planning",
        details: "Flutter setup, project planning, wireframe, core widgets.",
        practice: "Folder structure + first screen.",
      },
      {
        title: "Home screen UI",
        details: "Reusable widgets and ListView.",
        practice: "Expense list.",
      },
      {
        title: "Navigation + forms",
        details: "Navigation, multiple screens, forms with validation.",
        practice: "Add-expense form.",
      },
      {
        title: "Provider + Firebase Authentication",
        details: "State management (Provider) + Firebase Authentication.",
        practice: "Login and signup.",
      },
      {
        title: "Firestore",
        details: "Firestore: add, edit, delete, and search.",
        practice: "Full CRUD.",
      },
      {
        title: "Polish + testing",
        details: "Polish, bug fixing, testing, and local storage.",
        practice: "Final testing.",
      },
      {
        title: "Release + DEMO DAY",
        details:
          "Release build, Play Store publishing steps, DEMO DAY (each student presents their app).",
        demoDay: true,
      },
    ],
  },
} as const;

export const DAILY_STRUCTURE = [
  "30 min concept with live coding",
  "60 min hands-on lab",
  "20 min challenge task",
  "10 min Q&A",
] as const;

export const FAQS = [
  {
    question: "Do I need coding experience?",
    answer:
      "No. Both plans start with Dart basics and are designed to be beginner friendly.",
  },
  {
    question: "What do I need for the sessions?",
    answer:
      "A laptop is required; 8 GB RAM is recommended. Session access is live online through Google Meet or Zoom.",
  },
  {
    question: "Will I get session recordings?",
    answer:
      "Basic recordings are available for 10 days for streaming. Premium recordings are downloadable and available for 90 days.",
  },
  {
    question: "What is the difference between Basic and Premium?",
    answer:
      "Basic is a 5-day foundation with a guided mini app. Premium is a 10-day, project-focused plan covering an Expense Tracker, Firebase, Provider, and publishing steps.",
  },
  {
    question: "Can I upgrade from Basic to Premium?",
    answer:
      "Yes. Upgrade after Day 2 or at the end of Day 5 by paying only the difference between the plan prices.",
  },
  {
    question: "Will I receive a certificate?",
    answer:
      "Basic includes a participation certificate. Premium includes a completion and project certificate.",
  },
  {
    question: "What if I miss a session?",
    answer:
      "You can catch up with the recordings during the access period included in your plan.",
  },
  {
    question: "What is the refund policy?",
    answer: SESSION.refundPolicy,
  },
  {
    question: "How do I get support?",
    answer:
      "Use the WhatsApp link after submitting the registration form for session-related support.",
  },
] as const;

export const COMPARISON_ROWS = [
  {
    label: "Duration",
    basic: `${SESSION.basic.days} days`,
    premium: `${SESSION.premium.days} days`,
  },
  {
    label: "Live sessions",
    basic: `${SESSION.basic.days} sessions`,
    premium: `${SESSION.premium.days} sessions`,
  },
  { label: "Dart", basic: "Fundamentals", premium: "Basics + OOP + async" },
  {
    label: "Flutter",
    basic: "Fundamentals",
    premium: "Project-focused",
  },
  { label: "Project", basic: "Guided mini app", premium: "Expense Tracker" },
  { label: "Firebase", basic: "Not included", premium: "Authentication + Firestore" },
  {
    label: "State management",
    basic: "Not included",
    premium: "Provider",
  },
  {
    label: "Play Store",
    basic: "Not included",
    premium: "Publishing steps",
  },
  { label: "Code review", basic: "Not included", premium: "2 rounds (limit)" },
  {
    label: "Doubt support",
    basic: "Group chat (24-48 hours)",
    premium: "Priority chat (6-8 hours) + 30-min 1-to-1",
  },
  {
    label: "Recordings",
    basic: "10 days, streaming only",
    premium: "90 days, downloadable",
  },
  {
    label: "Source code",
    basic: "Day-wise",
    premium: "Complete project",
  },
  {
    label: "Seats",
    basic: "Open seats",
    premium: `${SESSION.seatsLeftPremium} seats`,
  },
  {
    label: "Price",
    basic: SESSION.basic.price,
    premium: SESSION.premium.price,
  },
] as const;

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
