import React from "react";
import {
    IconArrowLeft,
    IconCalendar,
    IconChartBar,
    IconBook2,
    IconClipboardCheck,
    IconClock,
    IconDatabase,
    IconDeviceMobile,
    IconFileExport,
    IconBell,
    IconWifiOff,
} from "@tabler/icons-react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProjectFooter } from "@/components/project-footer";
import { breadcrumbSchema, softwareApplicationSchema } from "@/lib/schema";

export const metadata: Metadata = {
    title: "Summit — Attendance & Academic Tracker",
    description:
        "Summit is an offline-first student companion for tracking attendance, managing timetables, recording duty leave, and monitoring syllabus progress.",
    keywords: [
        "Summit app",
        "attendance tracker",
        "student attendance app",
        "college attendance tracker",
        "academic planner",
        "timetable manager",
        "syllabus tracker",
        "offline attendance app",
        "duty leave tracker",
    ],
    openGraph: {
        title: "Summit — Attendance & Academic Tracker | Drape",
        description:
            "Keep track of classes, attendance, timetables, and syllabus progress with a simple offline-first student companion.",
        url: "https://drapelive.in/projects/summit",
        siteName: "Drape",
        images: [
            {
                url: "https://drapelive.in/og/summit.jpg",
                width: 1200,
                height: 630,
                alt: "Summit app",
            },
        ],
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Summit — Attendance & Academic Tracker | Drape",
        description:
            "A simple, offline-first companion for managing college life.",
        images: ["https://drapelive.in/og/summit.jpg"],
    },
    alternates: {
        canonical: "https://drapelive.in/projects/summit",
    },
};

const itemBreadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Summit", path: "/projects/summit" },
];

const SummitPage: React.FC = () => {
    const features = [
        {
            icon: <IconClipboardCheck size={28} />,
            title: "Attendance Tracking",
            description:
                "Record attendance lecture by lecture and keep track of subject-wise attendance percentages, without maintaining a separate spreadsheet.",
        },
        {
            icon: <IconCalendar size={28} />,
            title: "Timetable & Calendar",
            description:
                "Organise your weekly timetable, view scheduled lectures, and navigate your academic calendar to keep track of upcoming and previous classes.",
        },
        {
            icon: <IconChartBar size={28} />,
            title: "Attendance Insights",
            description:
                "Understand your attendance at a glance with subject-wise statistics and useful indicators that help you plan your remaining classes.",
        },
        {
            icon: <IconClock size={28} />,
            title: "Duty Leave Management",
            description:
                "Record duty leave entries and keep relevant academic attendance adjustments organised in one place.",
        },
        {
            icon: <IconBook2 size={28} />,
            title: "Syllabus Tracking",
            description:
                "Optionally record what was actually taught during each lecture. Organise topics by course and module, track progress, and revisit previously covered topics.",
        },
        {
            icon: <IconBell size={28} />,
            title: "Class Reminders",
            description:
                "Receive local reminders for scheduled classes and stay aware of your academic routine.",
        },
    ];

    const advantages = [
        {
            icon: <IconWifiOff size={30} />,
            title: "Works Offline",
            description:
                "Your academic records are stored locally on your device. No account, internet connection, or cloud synchronisation is required for everyday use.",
        },
        {
            icon: <IconDatabase size={30} />,
            title: "Your Data Stays Yours",
            description:
                "Your attendance, timetable, notes, and academic information remain on your device rather than being uploaded to developer-operated servers.",
        },
        {
            icon: <IconFileExport size={30} />,
            title: "Backup & Restore",
            description:
                "Export your academic information and restore it when needed, helping you retain your records when changing devices.",
        },
        {
            icon: <IconDeviceMobile size={30} />,
            title: "Built for Everyday Use",
            description:
                "A focused mobile experience that keeps everyday attendance management simple without turning it into another complicated academic portal.",
        },
    ];

    const syllabusFeatures = [
        "Import your official syllabus and organise it into courses, modules, and topics.",
        "Follow the suggested teaching sequence without being restricted by it.",
        "Record multiple topics covered during a single lecture.",
        "Revisit topics across multiple classes without losing previous coverage history.",
        "Add optional personal notes and reference links, including Google Drive, YouTube, and NPTEL.",
        "Monitor course progress using completed, in-progress, and not-started topics.",
    ];

    const screenshots = [
        "/projects/summit/screenshot-1.jpg",
        "/projects/summit/screenshot-2.jpg",
        "/projects/summit/screenshot-3.jpg",
    ];

    return (
        <div className="min-h-screen bg-beige-light">
            <JsonLd
                data={[
                    softwareApplicationSchema({
                        name: "Summit",
                        description:
                            "An offline-first student companion for tracking attendance, managing timetables, recording duty leave, and monitoring syllabus progress.",
                        applicationCategory: "EducationApplication",
                        path: "/projects/summit",
                        image: "/projects/summit/summit_icon.png",
                    }),
                    breadcrumbSchema(itemBreadcrumbs),
                ]}
            />

            <header className="fixed top-0 left-0 right-0 z-50 bg-beige-light">
                <div className="max-w-7xl mx-auto px-4 md:px-0 py-6">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-lg hover:gap-3 transition-all"
                    >
                        <IconArrowLeft size={20} />
                        Back to Home
                    </Link>
                </div>
            </header>

            <main
                id="main-content"
                className="pt-24 md:pt-32 px-5 md:px-0 pb-20"
            >
                <div className="max-w-4xl mx-auto">
                    <Breadcrumbs
                        items={itemBreadcrumbs.map((item) => ({
                            label: item.name,
                            href: item.path,
                        }))}
                    />

                    {/* Hero */}
                    <section className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-20">
                        <div className="w-24 h-24 md:w-32 md:h-32 shrink-0">
                            <Image
                                src="/projects/summit/summit_icon.png"
                                alt="Summit app logo"
                                width={128}
                                height={128}
                                priority
                                className="w-full h-full object-cover rounded-2xl"
                            />
                        </div>

                        <div className="text-center md:text-left">
                            <p className="text-sm font-semibold tracking-widest uppercase text-[#636B2F] mb-3">
                                Student Companion
                            </p>

                            <h1 className="text-4xl md:text-6xl font-bold mb-4">
                                Summit
                            </h1>

                            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
                                Stay on top of classes, attendance, and
                                everything you learn.
                            </p>

                            <p className="text-gray-500 mt-4">
                                An offline-first academic tracker built for
                                everyday college life.
                            </p>
                        </div>
                    </section>

                    <div className="space-y-20">
                        {/* Introduction */}
                        <section>
                            <h2 className="text-2xl md:text-3xl font-bold mb-4">
                                College life, organised.
                            </h2>

                            <p className="text-xl text-gray-700 leading-relaxed">
                                Keeping track of attendance, managing a
                                timetable, remembering duty leaves, and figuring
                                out how much of the syllabus has actually been
                                covered can get messy. Summit brings these
                                everyday academic activities together in one
                                simple place.
                            </p>

                            <p className="text-lg text-gray-700 leading-relaxed mt-4">
                                No complicated dashboards or unnecessary
                                workflows. Just the information you need to stay
                                organised throughout the semester.
                            </p>
                        </section>

                        {/* Core Features */}
                        <section>
                            <h2 className="text-2xl md:text-3xl font-bold mb-3">
                                Everything in one place
                            </h2>

                            <p className="text-gray-600 text-lg mb-8">
                                Tools designed around the everyday academic
                                routine.
                            </p>

                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                                {features.map((feature) => (
                                    <div
                                        key={feature.title}
                                        className="bg-white rounded-xl p-6 border border-gray-100"
                                    >
                                        <div className="w-12 h-12 bg-[#CFDBC2] rounded-full flex items-center justify-center mb-5">
                                            {feature.icon}
                                        </div>

                                        <h3 className="text-xl font-bold mb-2">
                                            {feature.title}
                                        </h3>

                                        <p className="text-gray-600 leading-relaxed">
                                            {feature.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Syllabus Tracking */}
                        <section className="bg-[#E8EBDD] rounded-2xl p-6 md:p-10">
                            <div className="max-w-2xl">
                                <p className="text-sm font-semibold tracking-widest uppercase text-[#636B2F] mb-3">
                                    Optional Feature
                                </p>

                                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                                    Not just attendance. Track what's being
                                    taught.
                                </h2>

                                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                                    Attendance tells you whether you attended a
                                    class. Summit's syllabus tracker helps you
                                    remember what actually happened in it.
                                </p>

                                <ul className="space-y-3">
                                    {syllabusFeatures.map((feature) => (
                                        <li
                                            key={feature}
                                            className="flex items-start gap-3 text-gray-700"
                                        >
                                            <span className="w-1.5 h-1.5 bg-[#636B2F] rounded-full mt-2.5 shrink-0" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <p className="text-sm text-gray-600 mt-6">
                                    Syllabus tracking is optional and can be
                                    disabled without deleting your saved
                                    syllabus information.
                                </p>
                            </div>
                        </section>

                        {/* Offline First */}
                        <section>
                            <h2 className="text-2xl md:text-3xl font-bold mb-4">
                                Your data. Your device.
                            </h2>

                            <p className="text-xl text-gray-700 leading-relaxed mb-8">
                                Summit is built around an offline-first
                                philosophy. Your academic information belongs to
                                you, not another account or cloud dashboard.
                            </p>

                            <div className="grid sm:grid-cols-2 gap-5">
                                {advantages.map((advantage) => (
                                    <div
                                        key={advantage.title}
                                        className="flex gap-4 bg-white rounded-xl p-6 border border-gray-100"
                                    >
                                        <div className="w-12 h-12 shrink-0 bg-[#CFDBC2] rounded-full flex items-center justify-center">
                                            {advantage.icon}
                                        </div>

                                        <div>
                                            <h3 className="text-xl font-bold mb-2">
                                                {advantage.title}
                                            </h3>

                                            <p className="text-gray-600 leading-relaxed">
                                                {advantage.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Screenshots */}
                        <section>
                            <h2 className="text-2xl md:text-3xl font-bold mb-3">
                                A look inside Summit
                            </h2>

                            <p className="text-gray-600 text-lg mb-8">
                                A closer look at the everyday experience.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                                {screenshots.map((src, index) => (
                                    <div
                                        key={src}
                                        className="bg-white rounded-xl overflow-hidden border border-gray-100 p-2"
                                    >
                                        <Image
                                            src={src}
                                            alt={`Summit app screenshot ${index + 1}`}
                                            width={300}
                                            height={640}
                                            sizes="(min-width: 768px) 33vw, 100vw"
                                            className="w-full h-auto object-contain rounded-lg"
                                        />
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Footer Links */}
                        <section className="border-t border-gray-200 pt-10 text-center">
                            <h2 className="text-2xl font-bold mb-3">
                                Built to make college life simpler.
                            </h2>

                            <p className="text-gray-600 mb-6">
                                Spend less time managing records and more time
                                learning.
                            </p>

                            <Link
                                href="/projects/summit/privacy"
                                className="text-gray-500 underline underline-offset-2 hover:text-gray-900 transition-colors"
                            >
                                Privacy Policy
                            </Link>
                        </section>
                    </div>
                </div>
            </main>

            <ProjectFooter currentSlug="summit" />
        </div>
    );
};

export default SummitPage;
