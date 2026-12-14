import React from "react";
import { IconArrowLeft } from "@tabler/icons-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy — Summit",
    description:
        "Privacy policy for Summit — an offline-first attendance and academic progress tracker.",
    openGraph: {
        title: "Privacy Policy — Summit | Drape",
        description:
            "Privacy policy for Summit — an offline-first attendance and academic progress tracker.",
        url: "https://drapelive.in/projects/summit/privacy",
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
        title: "Privacy Policy — Summit | Drape",
        description:
            "Privacy policy for Summit — an offline-first attendance and academic progress tracker.",
        images: ["https://drapelive.in/og/summit.jpg"],
    },
    alternates: {
        canonical: "https://drapelive.in/projects/summit/privacy",
    },
};

const PrivacyPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-beige-light">
            <header className="fixed top-0 left-0 right-0 z-50 bg-beige-light">
                <div className="max-w-7xl mx-auto px-4 md:px-0 py-6">
                    <Link
                        href="/projects/summit"
                        className="inline-flex items-center gap-2 text-lg hover:gap-3 transition-all"
                    >
                        <IconArrowLeft size={20} />
                        Back to Summit
                    </Link>
                </div>
            </header>

            <main
                id="main-content"
                className="pt-24 md:pt-32 px-5 md:px-0 pb-20"
            >
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold mb-2">
                        Privacy Policy
                    </h1>
                    <p className="text-gray-500 mb-12">
                        <strong>Last updated:</strong> December 13, 2026
                    </p>

                    <div className="space-y-10 text-gray-700 leading-relaxed text-lg">
                        <section>
                            <h2 className="text-2xl font-bold mb-3 text-black">
                                Introduction
                            </h2>
                            <p>
                                Summit (&quot;we&quot;, &quot;our&quot;,
                                &quot;the app&quot;) is an attendance and
                                academic progress tracking application developed
                                and published by <strong>drapelive</strong>. It
                                helps students manage their subjects, class
                                timetables, attendance, duty leave records, and
                                syllabus progress. Summit is designed with an
                                offline-first approach, keeping your academic
                                information on your device. This privacy policy
                                explains what information the app handles, how
                                it is used, and how it is protected.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-3 text-black">
                                Data We Collect and Store
                            </h2>
                            <p className="mb-4">
                                Summit does not require account registration,
                                login, or personal identification to use its
                                features. Information you enter into the app is
                                stored locally on your device.
                            </p>

                            <h3 className="text-xl font-bold mb-2">
                                Academic and Attendance Information
                            </h3>
                            <p className="mb-4">
                                You may enter subject names, course details,
                                timetable schedules, lecture dates, attendance
                                records, and related academic information. This
                                information is used to calculate attendance
                                statistics and help you manage your academic
                                schedule.
                            </p>

                            <h3 className="text-xl font-bold mb-2">
                                Duty Leave Information
                            </h3>
                            <p className="mb-4">
                                The app allows you to record duty leave entries,
                                including dates, categories, and related
                                details. This information is stored locally and
                                used to maintain your attendance records.
                            </p>

                            <h3 className="text-xl font-bold mb-2">
                                Syllabus and Class Coverage Information
                            </h3>
                            <p className="mb-4">
                                If you enable syllabus tracking, you may store
                                course information, modules, topics, teaching
                                progress, and details about the syllabus content
                                covered during individual classes. You may also
                                add optional personal notes and reference links,
                                such as Google Drive documents, YouTube videos,
                                NPTEL resources, and textbooks. Syllabus
                                tracking can be disabled at any time without
                                deleting previously saved syllabus information.
                            </p>

                            <h3 className="text-xl font-bold mb-2">
                                App Preferences
                            </h3>
                            <p>
                                Summit stores your application preferences and
                                settings, including notification preferences and
                                feature configurations, to provide the intended
                                app experience.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-3 text-black">
                                How We Use Your Data
                            </h2>
                            <p className="mb-3">
                                Information stored in Summit is used exclusively
                                to provide the application's functionality,
                                including:
                            </p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>
                                    <strong>Attendance management:</strong>{" "}
                                    Recording attendance, calculating attendance
                                    percentages, and displaying subject
                                    statistics.
                                </li>
                                <li>
                                    <strong>Timetable management:</strong>{" "}
                                    Organising subjects, lecture schedules, and
                                    calendar information.
                                </li>
                                <li>
                                    <strong>Duty leave tracking:</strong>{" "}
                                    Recording duty leave entries and maintaining
                                    relevant attendance adjustments.
                                </li>
                                <li>
                                    <strong>Syllabus tracking:</strong>{" "}
                                    Recording topics covered during classes,
                                    tracking topic completion, and displaying
                                    syllabus progress.
                                </li>
                                <li>
                                    <strong>
                                        Personal notes and resources:
                                    </strong>{" "}
                                    Saving optional class notes and reference
                                    links for future access.
                                </li>
                                <li>
                                    <strong>Notifications:</strong> Scheduling
                                    local reminders and other app-related
                                    notifications.
                                </li>
                                <li>
                                    <strong>Backup and restoration:</strong>{" "}
                                    Exporting and restoring your academic
                                    information when you choose to do so.
                                </li>
                            </ul>
                            <p className="mt-4">
                                Your information is not used for advertising,
                                behavioural profiling, or marketing purposes.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-3 text-black">
                                Data Storage and Security
                            </h2>
                            <p className="mb-3">
                                Summit follows a local-first storage approach:
                            </p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>
                                    Your attendance records, timetable, duty
                                    leave entries, syllabus data, notes, and
                                    preferences are stored locally on your
                                    device.
                                </li>
                                <li>
                                    Summit does not upload this information to
                                    developer-operated servers.
                                </li>
                                <li>
                                    The app does not provide account-based cloud
                                    synchronisation.
                                </li>
                                <li>
                                    Your information remains available locally
                                    when you close and reopen the application.
                                </li>
                            </ul>
                            <p className="mt-4">
                                We do not have direct access to the academic
                                information stored on your device. The security
                                of this information also depends on your
                                device's security settings and access controls.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-3 text-black">
                                Third-Party Services and External Links
                            </h2>
                            <p className="mb-3">
                                Summit does not sell, rent, or share your
                                academic information with advertisers or
                                unrelated third parties. The app does not use
                                advertising or behavioural tracking services.
                            </p>
                            <h3 className="text-xl font-bold mb-2">
                                External Resources
                            </h3>
                            <p className="mb-3">
                                You can save and open external reference links,
                                including Google Drive, YouTube, NPTEL,
                                textbooks, and other websites. These links are
                                stored as URLs within the app. Summit does not
                                integrate with the Google Drive API or access
                                your Google account.
                            </p>
                            <p>
                                When you open an external link, the destination
                                website or application may collect information
                                according to its own privacy policy. Summit does
                                not control the privacy practices of these
                                external services or guarantee that a saved
                                resource is publicly accessible.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-3 text-black">
                                Notifications and Permissions
                            </h2>
                            <p className="mb-3">
                                Summit may request Android permissions necessary
                                for its functionality, including:
                            </p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>
                                    <strong>Notifications:</strong> To display
                                    scheduled class reminders and other
                                    app-related notifications.
                                </li>
                                <li>
                                    <strong>Boot completed:</strong> If
                                    required, to restore scheduled notifications
                                    after your device restarts.
                                </li>
                            </ul>
                            <p className="mt-4">
                                Notifications are managed locally on your
                                device. Summit does not use a remote push
                                notification server to deliver them. Permissions
                                are used only for their intended application
                                functionality.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-3 text-black">
                                Data Export and Backup
                            </h2>
                            <p className="mb-3">
                                Summit may provide data export and backup
                                functionality, allowing you to create a backup
                                of your academic information and restore it when
                                needed.
                            </p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>
                                    Exported files may contain attendance
                                    records, timetable information, duty leave
                                    entries, syllabus data, notes, resources,
                                    and app preferences.
                                </li>
                                <li>
                                    You control when and where exported files
                                    are saved or shared.
                                </li>
                                <li>
                                    If you share a backup through another
                                    application or service, its privacy policy
                                    and security practices apply.
                                </li>
                            </ul>
                            <p className="mt-4">
                                You are responsible for keeping exported backup
                                files secure and sharing them only with trusted
                                recipients.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-3 text-black">
                                Data Retention and Deletion
                            </h2>
                            <p className="mb-3">
                                Your information remains stored locally on your
                                device until you delete it or remove the
                                application's stored data.
                            </p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>
                                    <strong>Data retention:</strong> Academic
                                    records, syllabus history, notes, resources,
                                    and preferences are retained locally across
                                    normal app restarts.
                                </li>
                                <li>
                                    <strong>Feature settings:</strong> Disabling
                                    optional features, including syllabus
                                    tracking, changes their availability in the
                                    app but does not automatically delete
                                    previously saved information.
                                </li>
                                <li>
                                    <strong>Deletion:</strong> You can manage or
                                    delete information through the application's
                                    available features.
                                </li>
                                <li>
                                    <strong>Uninstalling:</strong> Uninstalling
                                    Summit or clearing its application storage
                                    may permanently remove locally stored
                                    information.
                                </li>
                                <li>
                                    <strong>Exported files:</strong> Previously
                                    exported backups are not automatically
                                    deleted when you uninstall the app. You must
                                    delete those files separately.
                                </li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-3 text-black">
                                Your Rights and Choices
                            </h2>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>
                                    <strong>Control your data:</strong> You can
                                    manage your academic information within the
                                    app.
                                </li>
                                <li>
                                    <strong>Optional syllabus tracking:</strong>{" "}
                                    You can enable or disable syllabus tracking
                                    without losing previously recorded syllabus
                                    information.
                                </li>
                                <li>
                                    <strong>Notifications:</strong> You can
                                    manage notification permissions through your
                                    device settings.
                                </li>
                                <li>
                                    <strong>Backup:</strong> You can export your
                                    information to retain a separate copy.
                                </li>
                                <li>
                                    <strong>Uninstall:</strong> You can stop
                                    using the app at any time. Locally stored
                                    data may be removed when the application is
                                    uninstalled.
                                </li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-3 text-black">
                                Children's Privacy
                            </h2>
                            <p>
                                Summit is a general-purpose academic
                                productivity application. It is not specifically
                                designed to collect personal information from
                                children. Summit does not knowingly collect
                                personal information from children through
                                developer-operated servers.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-3 text-black">
                                Changes to This Privacy Policy
                            </h2>
                            <p>
                                We may update this Privacy Policy when
                                application functionality or privacy practices
                                change. Any updates will be published on this
                                page, and the &quot;Last updated&quot; date will
                                be revised accordingly. We encourage users to
                                review this page periodically.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-3 text-black">
                                Contact
                            </h2>
                            <p>
                                For questions about this Privacy Policy or
                                Summit's privacy practices, please contact us at{" "}
                                <a
                                    href="mailto:drapelive@gmail.com"
                                    className="underline underline-offset-2 hover:text-gray-900 transition-colors"
                                >
                                    drapelive@gmail.com
                                </a>
                                .
                            </p>
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default PrivacyPage;
