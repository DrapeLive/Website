import React from "react";
import { IconArrowLeft } from "@tabler/icons-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — HP Game",
  description:
    "Privacy policy for HP Game — a tabletop coin game you can play with a friend or the computer, entirely offline.",
  openGraph: {
    title: "Privacy Policy — HP Game | Drape",
    description:
      "Privacy policy for HP Game — a tabletop coin game you can play with a friend or the computer, entirely offline.",
    url: "https://drapelive.in/projects/hp_game/privacy",
    siteName: "Drape",
    images: [
      {
        url: "https://drapelive.in/projects/hp_game/banner.png",
        width: 1024,
        height: 500,
        alt: "HP Game banner",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy — HP Game | Drape",
    description:
      "Privacy policy for HP Game — a tabletop coin game you can play with a friend or the computer, entirely offline.",
    images: ["https://drapelive.in/projects/hp_game/banner.png"],
  },
  alternates: {
    canonical: "https://drapelive.in/projects/hp_game/privacy",
  },
};

const localData = [
  {
    data: "Player names",
    purpose:
      "Shown on the board and on the match result screen for the players in the current match.",
  },
  {
    data: "Match in progress",
    purpose:
      "Lets you pause the game, close it, and choose Continue match when you come back.",
  },
  {
    data: "Scores and section ownership",
    purpose: "Powers the scoreboard, section owners, and match result.",
  },
  {
    data: "Sound and vibration preferences",
    purpose: "Remembers whether sound and vibration are turned on or off.",
  },
];

const PrivacyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-beige-light">
      <header className="fixed top-0 left-0 right-0 z-50 bg-beige-light">
        <div className="max-w-7xl mx-auto px-4 md:px-0 py-6">
          <Link
            href="/projects/hp_game"
            className="inline-flex items-center gap-2 text-lg hover:gap-3 transition-all"
          >
            <IconArrowLeft size={20} />
            Back to HP Game
          </Link>
        </div>
      </header>

      <main id="main-content" className="pt-24 md:pt-32 px-5 md:px-0 pb-20">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            Privacy Policy
          </h1>
          <p className="text-gray-500 mb-12">
            <strong>Last updated:</strong> December 9, 2026
          </p>

          <div className="space-y-10 text-gray-700 leading-relaxed text-lg">
            <section>
              <h2 className="text-2xl font-bold mb-3 text-black">
                Introduction
              </h2>
              <p>
                HP Game (&quot;we&quot;, &quot;our&quot;, &quot;the app&quot;) is a
                tabletop coin game developed and published by{" "}
                <strong>drapelive</strong>. You can play with a friend on the
                same device or take on the computer. This privacy policy explains
                how the game handles your information.
              </p>
              <p className="mt-4">
                HP Game is designed to work offline. It does not require an
                account, and the information needed to play stays on your device.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-3 text-black">
                Data We Collect
              </h2>
              <p>
                We do not collect personal information. HP Game has no accounts,
                sign-in, contact forms, or cloud sync. We do not collect your
                name, email address, phone number, location, contacts, photos, or
                device identifiers.
              </p>
              <p className="mt-4">
                The game does not use analytics, crash reporting, advertising, or
                tracking services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-3 text-black">
                Data Stored on Your Device
              </h2>
              <p className="mb-6">
                To make the game work, HP Game saves the following information
                locally on your device. This information is never sent to us or to
                anyone else:
              </p>

              <div className="bg-white rounded-xl overflow-hidden border border-gray-100 mb-6">
                <table className="w-full text-base">
                  <thead>
                    <tr className="bg-[#CFDBC2]">
                      <th className="text-left py-3 px-4 font-bold">Data</th>
                      <th className="text-left py-3 px-4 font-bold">Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    {localData.map((item, index) => (
                      <tr key={index} className="border-t border-gray-100">
                        <td className="py-3 px-4 font-medium align-top">
                          {item.data}
                        </td>
                        <td className="py-3 px-4 align-top">{item.purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p>
                The player names you enter are only used to show whose turn it is
                and who owns which section. You can choose any names you like, and
                no real name is required.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-3 text-black">
                Offline Play
              </h2>
              <p>
                HP Game can be played without an internet connection. Because the
                game does not rely on our servers, your match details and settings
                are not transmitted over the network.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-3 text-black">
                Third-Party Services
              </h2>
              <p>
                HP Game does not use third-party analytics, advertising, social
                media, or tracking services. No data is sold, rented, or shared
                with anyone for marketing purposes.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-3 text-black">
                Data Security
              </h2>
              <p>
                Information saved by HP Game stays in the app&apos;s storage on
                your device and is protected by your device&apos;s own security,
                such as your screen lock and app permissions. Since the game does
                not send this information to a server, there is no server-side copy
                of your matches or settings.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-3 text-black">
                Data Retention and Deletion
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>On your device:</strong> Match details, player names,
                  scores, and settings stay on your device until you clear the
                  app&apos;s data or uninstall the app.
                </li>
                <li>
                  <strong>No server copy:</strong> We do not keep a copy of your
                  matches or settings, so there is nothing for us to delete on our
                  side.
                </li>
                <li>
                  <strong>In-game reset:</strong> Starting a new match replaces the
                  previous match in progress.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-3 text-black">
                Children&apos;s Privacy
              </h2>
              <p>
                HP Game is a family-friendly game that does not require an
                account and does not collect personal information. We do not
                knowingly collect personal information from children.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-3 text-black">
                Changes to This Policy
              </h2>
              <p>
                We may update this privacy policy from time to time. Any changes
                will be reflected on this page, and the &quot;Last updated&quot;
                date above will be revised accordingly.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-3 text-black">Contact</h2>
              <p>
                For questions about this privacy policy, please contact us at{" "}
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
