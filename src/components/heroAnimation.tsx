"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import type { DotLottieReactProps } from "@lottiefiles/dotlottie-react";

const DotLottieReact = dynamic(
  () => import("@lottiefiles/dotlottie-react").then((mod) => mod.DotLottieReact),
  { ssr: false },
);

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(notify: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

function prefersReducedMotion() {
  return window.matchMedia(motionQuery).matches;
}

function defaultToStaticHero() {
  return true;
}

export default function HeroAnimation() {
  const reducedMotion = useSyncExternalStore(subscribeToMotionPreference, prefersReducedMotion, defaultToStaticHero);
  const [ready, setReady] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const timeout = window.setTimeout(() => setReady(true), 300);
    return () => window.clearTimeout(timeout);
  }, [reducedMotion]);

  const attachIntro = useCallback<NonNullable<DotLottieReactProps["dotLottieRefCallback"]>>((player) => {
    if (!player) return;
    const onComplete = () => setIntroComplete(true);
    player.addEventListener("complete", onComplete);
    return () => player.removeEventListener("complete", onComplete);
  }, []);

  return (
    <div aria-hidden="true" className="relative aspect-square w-full max-w-44 md:max-w-[350px]">
      <div className="absolute inset-[12%] rounded-full bg-sage/55 blur-2xl" />
      {ready && !reducedMotion ? (
        <DotLottieReact
          className="relative size-full"
          src={introComplete ? "/hero-anim-loop.json" : "/hero-anim-load.json"}
          loop={introComplete}
          autoplay
          dotLottieRefCallback={introComplete ? undefined : attachIntro}
        />
      ) : (
        <div className="absolute inset-[13%] grid place-items-center rounded-full border border-olive/25 bg-sage/45">
          <Image src="/drape-logo.svg" alt="" width={112} height={112} className="h-auto w-[46%]" />
        </div>
      )}
    </div>
  );
}
