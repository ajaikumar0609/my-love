/**
 * Central pacing + palette config. Tune the whole story's rhythm here.
 * `weight` scales scroll length of a chapter: heavy = slow and painful,
 * light = quick and joyful (mirrors the emotional arc).
 */

export type PaletteName =
  | "black"
  | "morning"
  | "cool"
  | "warm"
  | "purple"
  | "pink"
  | "gray"
  | "void"
  | "gold"
  | "navy";

export const paletteClass: Record<PaletteName, string> = {
  black: "palette-black",
  morning: "palette-morning",
  cool: "palette-cool",
  warm: "palette-warm",
  purple: "palette-purple",
  pink: "palette-pink",
  gray: "palette-gray",
  void: "palette-void",
  gold: "palette-gold",
  navy: "palette-navy",
};

/** Scroll-length weight per chapter id (1 = 100vh of scroll distance). */
export const pacing: Record<string, number> = {
  intro: 2.2,
  bus: 2.6,
  "school-ends": 2.0,
  birthday: 2.8,
  "fake-id": 2.2,
  chats: 2.4,
  confession: 2.6,
  escape: 2.4,
  "turning-point": 2.8,
  proposal1: 2.2,
  breakup: 2.8,
  "waiting-bus": 2.6,
  twist: 2.4,
  guilt: 2.6,
  proposal2: 2.2,
  today: 2.2,
  ending: 3.2,
};

export const timing = {
  typeSpeed: 58,
  typeSpeedSlow: 96,
  reveal: 1.5,
  revealStagger: 0.5,
  heavyStagger: 0.95,
  ease: "power2.inOut",
  softEase: "power1.inOut",
  spring: { type: "spring", stiffness: 120, damping: 18, mass: 0.9 } as const,
};
