"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";

// The Christmas hat comes off once New Year's Day is over in Honiara (UTC+11).
const HAT_UNTIL = Date.parse("2027-01-02T00:00:00+11:00");

// Checked in the browser: pages are prerendered, so a build-time check would
// leave the hat on until the next deploy.
const subscribe = () => () => {};
const isHatSeason = () => Date.now() < HAT_UNTIL;
const isHatSeasonOnServer = () => false;

/** Size it by height through `className`, e.g. "h-6". */
export default function Logo({ className, priority }: { className: string; priority?: boolean }) {
  const showHat = useSyncExternalStore(subscribe, isHatSeason, isHatSeasonOnServer);

  return (
    <span className="relative inline-block align-top">
      <Image
        src="/logo.png"
        alt="Exceed Enterprise Limited"
        width={98}
        height={28}
        priority={priority}
        className={`${className} w-auto`}
      />
      {showHat && <ChristmasHat />}
    </span>
  );
}

// Shares the logo's proportions, so the hat stays on the first "e" at any size.
function ChristmasHat() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 2576 736"
      className="absolute inset-0 h-full w-full overflow-visible pointer-events-none"
    >
      <g transform="rotate(-14 303 338)">
        <path
          d="M150 190C170 20 230 -150 345 -170C450 -185 525 -110 530 -10C480 -55 435 -55 410 -30C425 40 445 110 456 190Q303 90 150 190Z"
          fill="#e0242f"
        />
        <path d="M410 -30C390 -65 365 -80 335 -85C370 -40 395 60 400 160L456 190C445 110 425 40 410 -30Z" fill="#a81420" />
        <path d="M135 212Q303 98 471 212" fill="none" stroke="#fff" strokeWidth="84" strokeLinecap="round" />
        <circle cx="530" cy="10" r="56" fill="#fff" />
      </g>
    </svg>
  );
}
