import React from "react";
import {
  IconArrowLeft,
  IconCheck,
  IconCoin,
  IconCpu,
  IconDeviceGamepad,
  IconPlayerPause,
  IconRefresh,
  IconSettings,
  IconTarget,
  IconUsers,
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
  title: "HP Game — Tabletop Coin Game",
  description:
    "HP Game is a little tabletop game about sliding a coin and claiming sections. Play a friend on the same device or take on the computer on Easy, Medium, or Hard.",
  keywords: [
    "tabletop game",
    "coin game",
    "sliding coin game",
    "two player game",
    "single player game",
    "offline game",
    "casual game",
    "high point",
    "hp game",
  ],
  openGraph: {
    title: "HP Game — Tabletop Coin Game | Drape",
    description:
      "Slide the coin, score points, and claim sections. Play a friend on the same device or challenge the computer.",
    url: "https://drapelive.in/projects/hp_game",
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
    title: "HP Game — Tabletop Coin Game | Drape",
    description:
      "Slide the coin, score points, and claim sections. Play a friend or the computer, offline.",
    images: ["https://drapelive.in/projects/hp_game/banner.png"],
  },
  alternates: {
    canonical: "https://drapelive.in/projects/hp_game",
  },
};

const itemBreadcrumbs = [
  { name: "Home", path: "/" },
  { name: "HP Game", path: "/projects/hp_game" },
];

const HpGamePage: React.FC = () => {
  const steps = [
    {
      step: "01",
      title: "Choose Your Board",
      description:
        "Pick a board with 5, 7, 9, or 11 sections and enter the player names. Player 1 goes first. Each section is worth the number printed on it, and the gold section at the top — High Point, or HP — is worth the most on that board.",
    },
    {
      step: "02",
      title: "Take Your Shot",
      description:
        "Put your finger on the coin at the bottom, pull straight down, then let go. A short pull sends the coin a little way; a longer pull sends it farther. Wait for the coin to stop to see what you earned.",
    },
    {
      step: "03",
      title: "Watch Where It Stops",
      description:
        "You can score in an open section or one you already own. If the resting coin touches a line between sections, lands in a section your opponent owns, or stops outside the scoring area, you get zero points and your turn ends.",
    },
    {
      step: "04",
      title: "Claim a Section",
      description:
        "After a good shot, tap an open section on your side of the board. One point fills one small circle, so four points can fill four empty circles in one go. When all four are full they connect into an X and your name appears — that section is yours for the rest of the match.",
    },
    {
      step: "05",
      title: "Win the Board",
      description:
        "Keep playing until every section has an owner. Whoever claims the most sections wins. Pick Play again for a rematch on the same size board.",
    },
  ];

  const modes = [
    {
      icon: <IconUsers size={32} className="text-black" />,
      title: "Player vs Player",
      description:
        "Two players share the same device. Pass it back and forth and take turns sliding the coin.",
    },
    {
      icon: <IconCpu size={32} className="text-black" />,
      title: "Player vs Computer",
      description:
        "Play solo against the computer and choose Easy, Medium, or Hard before the match begins.",
    },
  ];

  const boardSizes = [5, 7, 9, 11];

  const features = [
    {
      icon: <IconDeviceGamepad size={32} className="text-black" />,
      title: "Same-Device Multiplayer",
      description:
        "Play with a friend on one phone — no accounts, lobbies, or internet connection needed.",
    },
    {
      icon: <IconCpu size={32} className="text-black" />,
      title: "Three Difficulty Levels",
      description:
        "Take on the computer on Easy, Medium, or Hard, and pick the challenge that fits you.",
    },
    {
      icon: <IconCoin size={32} className="text-black" />,
      title: "Pull-and-Release Shots",
      description:
        "Hold the coin, pull straight down, and let go. The length of the pull decides how far it travels.",
    },
    {
      icon: <IconTarget size={32} className="text-black" />,
      title: "Claim by Points",
      description:
        "Every point fills one circle. Fill all four circles to connect them into an X and claim the section.",
    },
    {
      icon: <IconPlayerPause size={32} className="text-black" />,
      title: "Pause & Continue",
      description:
        "Pause any time, or close the game partway through and choose Continue match when you come back.",
    },
    {
      icon: <IconRefresh size={32} className="text-black" />,
      title: "Quick Rematches",
      description:
        "Finish a match and jump straight into a rematch on the same board size with Play again.",
    },
    {
      icon: <IconSettings size={32} className="text-black" />,
      title: "Sound & Vibration Settings",
      description:
        "Sound and vibration can each be turned off in Settings whenever you want a quieter game.",
    },
    {
      icon: <IconWifiOff size={32} className="text-black" />,
      title: "Play Offline",
      description:
        "The whole game works offline — play on a flight, a road trip, or anywhere with no signal.",
    },
  ];

  const screenshots = [
    {
      src: "/projects/hp_game/Title.png",
      alt: "HP Game title screen with the High Point logo and New match button",
      caption: "Start a new match",
    },
    {
      src: "/projects/hp_game/Opponent.png",
      alt: "HP Game opponent selection screen with Player vs Player and Player vs Computer",
      caption: "Play a friend or the computer",
    },
    {
      src: "/projects/hp_game/Claim.png",
      alt: "HP Game board showing claimed sections and points being placed",
      caption: "Fill four circles to claim a section",
    },
    {
      src: "/projects/hp_game/Result.png",
      alt: "HP Game match result screen showing the winner and section owners",
      caption: "Most sections wins",
    },
  ];

  return (
    <div className="min-h-screen bg-beige-light">
      <JsonLd
        data={[
          softwareApplicationSchema({
            name: "HP Game",
            description:
              "A little tabletop game about sliding a coin and claiming sections. Play a friend on the same device or take on the computer on Easy, Medium, or Hard.",
            applicationCategory: "GameApplication",
            path: "/projects/hp_game",
            image: "/projects/hp_game/banner.png",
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

      <main id="main-content" className="pt-24 md:pt-32 px-5 md:px-0 pb-20">
        <div className="max-w-4xl mx-auto">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "HP Game" }]}
          />

          <div className="mb-16">
            <div className="rounded-2xl overflow-hidden border border-gray-100 mb-8">
              <Image
                src="/projects/hp_game/banner.png"
                alt="HP Game — a tabletop coin game where four in a row wins the board"
                width={1024}
                height={500}
                priority
                sizes="(min-width: 896px) 896px, 100vw"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">HP Game</h1>
              <p className="text-xl md:text-2xl text-gray-600">
                Tabletop Coin Game
              </p>
            </div>
          </div>

          <div className="space-y-16">
            <section>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">About</h2>
              <p className="text-xl text-gray-700 leading-relaxed">
                HP Game is a little tabletop game about sliding a coin and
                claiming sections. Pull the coin back, let go, and wherever it
                stops decides your points. Spend those points filling circles in
                the sections on your side of the board — four filled circles
                connect into an X, and that section is yours for the rest of the
                match. Play with a friend on the same device or take on the
                computer on Easy, Medium, or Hard.
              </p>
              <p className="text-xl text-gray-700 leading-relaxed mt-4">
                Each section is worth the number printed on it. The gold section
                at the top is called High Point, or HP, and it gives you the most
                points on that board.
              </p>
            </section>

            <section>
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Game Modes</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {modes.map((mode, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-6 border border-gray-100"
                  >
                    <div className="w-14 h-14 bg-[#CFDBC2] rounded-full flex items-center justify-center mb-4">
                      {mode.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{mode.title}</h3>
                    <p className="text-gray-600">{mode.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl md:text-3xl font-bold mb-6">
                How to Play
              </h2>
              <div className="space-y-5">
                {steps.map((step, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-6 border border-gray-100"
                  >
                    <div className="flex items-start gap-4">
                      <span className="text-2xl font-bold text-[#636B2F] flex-shrink-0">
                        {step.step}
                      </span>
                      <div>
                        <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                        <p className="text-gray-600 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-xl p-6 border border-gray-100 mt-5">
                <h3 className="text-xl font-bold mb-3">Spending Your Points</h3>
                <ul className="space-y-3">
                  {[
                    "You can spend your points in a different section from where the coin landed.",
                    "If you fill a section and still have points left, use them in another open section on your side before your turn ends.",
                    "You can also build up a section over several turns.",
                    "You can pause any time. If you close the game partway through, choose Continue match when you come back.",
                    "Sound and vibration can each be turned off in Settings.",
                  ].map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-gray-700"
                    >
                      <IconCheck
                        size={22}
                        className="text-green-600 mt-0.5 flex-shrink-0"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl md:text-3xl font-bold mb-6">
                Board Sizes
              </h2>
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                Every board has a High Point section at the top. Choose the size
                that fits the match you want.
              </p>
              <div className="flex flex-wrap gap-3">
                {boardSizes.map((size) => (
                  <span
                    key={size}
                    className="bg-white px-5 py-3 rounded-full text-lg font-medium border border-gray-200"
                  >
                    {size} sections
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Features</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-6 border border-gray-100"
                  >
                    <div className="w-14 h-14 bg-[#CFDBC2] rounded-full flex items-center justify-center mb-4">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl md:text-3xl font-bold mb-6">
                Screenshots
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {screenshots.map((screenshot, index) => (
                  <figure
                    key={index}
                    className="bg-white rounded-xl overflow-hidden border border-gray-100"
                  >
                    <Image
                      src={screenshot.src}
                      alt={screenshot.alt}
                      width={540}
                      height={960}
                      sizes="(min-width: 896px) 448px, (min-width: 640px) 50vw, 100vw"
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="px-4 py-3 text-sm text-gray-600">
                      {screenshot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>

            <section className="text-center">
              <Link
                href="/projects/hp_game/privacy"
                className="text-gray-500 underline underline-offset-2 hover:text-gray-700 transition-colors"
              >
                Privacy Policy
              </Link>
            </section>
          </div>
        </div>
      </main>
      <ProjectFooter currentSlug="hp_game" />
    </div>
  );
};

export default HpGamePage;
