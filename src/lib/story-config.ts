import { type ChapterId, story } from "./story-content";
import type { PaletteName } from "./story-theme";
import type { Cue } from "./ambience";

export type Scene = {
  id: string;
  chapterId: ChapterId;
  title?: string;
  subtitle?: string;
  emotion: string;
  palette: PaletteName;
  typography: "hero" | "large" | "medium" | "small";
  animation:
    | "typewriter"
    | "assemble"
    | "fall"
    | "scatter-converge"
    | "reveal"
    | "freeze"
    | "flash";
  duration: number;
  transitionOut: "fade" | "blur-dissolve" | "color-bleed" | "flash-cut";
  sound?: Cue[];
  copy?: string[];
};

export const scenes: Scene[] = [
  // 0. INTRO
  {
    id: "intro.lines",
    chapterId: "intro",
    emotion: "Mystery",
    palette: "black",
    typography: "hero",
    animation: "reveal",
    duration: 2.0,
    transitionOut: "fade",
    sound: ["heartbeat"],
    copy: [...story.intro.lines, story.intro.title, story.intro.tagline],
  },
  // 1. BUS
  {
    id: "bus.story",
    chapterId: "bus",
    emotion: "Nostalgia",
    palette: "morning",
    typography: "hero",
    animation: "reveal",
    duration: 2.5,
    transitionOut: "fade",
    sound: ["wind"],
    copy: [story.bus.yearStart, story.bus.backSeat, story.bus.frontSeat, story.bus.thought, story.bus.realization],
  },
  // 2. SCHOOL ENDS
  {
    id: "school-ends.story",
    chapterId: "school-ends",
    emotion: "Time",
    palette: "cool",
    typography: "medium",
    animation: "reveal",
    duration: 2.0,
    transitionOut: "fade",
    sound: ["wind"],
    copy: [story.schoolEnds.event, story.schoolEnds.action, story.schoolEnds.tagline, story.schoolEnds.reflection],
  },
  // 3. BIRTHDAY
  {
    id: "birthday.dialog",
    chapterId: "birthday",
    emotion: "Surprise",
    palette: "warm",
    typography: "large",
    animation: "reveal",
    duration: 2.5,
    transitionOut: "fade",
    sound: ["piano"],
    copy: [story.birthday.date, ...story.birthday.dialog.map((d) => `${d.speaker}: ${d.text}`)],
  },
  // 4. FAKE ID
  {
    id: "fake-id.story",
    chapterId: "fake-id",
    emotion: "Fun",
    palette: "purple",
    typography: "medium",
    animation: "reveal",
    duration: 2.0,
    transitionOut: "fade",
    sound: ["piano"],
    copy: [story.fakeId.ajaiQuery, story.fakeId.herReply, story.fakeId.reveal, story.fakeId.ajaiReaction],
  },
  // 5. CHATS
  {
    id: "chats.notes",
    chapterId: "chats",
    emotion: "Comfort",
    palette: "purple",
    typography: "small",
    animation: "reveal",
    duration: 2.2,
    transitionOut: "fade",
    sound: ["piano"],
    copy: [...story.chats.notes.map((n) => `${n.speaker}: ${n.text}`), story.chats.loveStatus],
  },
  // 6. CONFESSION
  {
    id: "confession.interview",
    chapterId: "confession",
    emotion: "Shock",
    palette: "gold",
    typography: "large",
    animation: "reveal",
    duration: 2.5,
    transitionOut: "fade",
    sound: ["heartbeat"],
    copy: [story.confession.date, ...story.confession.questions, story.confession.confessionText],
  },
  // 7. ESCAPE
  {
    id: "escape.excuses",
    chapterId: "escape",
    emotion: "Uncertainty",
    palette: "gray",
    typography: "medium",
    animation: "reveal",
    duration: 2.2,
    transitionOut: "fade",
    sound: ["wind"],
    copy: [...story.escape.ajaiExcuse, story.escape.lesson],
  },
  // 8. TURNING POINT
  {
    id: "turning-point.words",
    chapterId: "turning-point",
    emotion: "Respect",
    palette: "warm",
    typography: "hero",
    animation: "reveal",
    duration: 2.6,
    transitionOut: "color-bleed",
    sound: ["piano"],
    copy: [story.turningPoint.context, story.turningPoint.ajaiRealization, ...story.turningPoint.transformation],
  },
  // 9. PROPOSAL 1
  {
    id: "proposal1.date",
    chapterId: "proposal1",
    emotion: "Commitment",
    palette: "pink",
    typography: "hero",
    animation: "flash",
    duration: 2.0,
    transitionOut: "fade",
    sound: ["heartbeat"],
    copy: [story.proposal1.date, story.proposal1.result],
  },
  // 10. BREAKUP
  {
    id: "breakup.montage",
    chapterId: "breakup",
    emotion: "Pain",
    palette: "black",
    typography: "large",
    animation: "reveal",
    duration: 2.8,
    transitionOut: "fade",
    sound: ["rain"],
    copy: [story.breakup.trigger, ...story.breakup.montage],
  },
  // 11. WAITING BUS
  {
    id: "waiting-bus.story",
    chapterId: "waiting-bus",
    emotion: "Loneliness",
    palette: "cool",
    typography: "medium",
    animation: "reveal",
    duration: 2.5,
    transitionOut: "fade",
    sound: ["wind"],
    copy: [story.waitingBus.duration, story.waitingBus.story, story.waitingBus.quote],
  },
  // 12. TWIST
  {
    id: "twist.trust",
    chapterId: "twist",
    emotion: "Trust",
    palette: "void",
    typography: "medium",
    animation: "reveal",
    duration: 2.2,
    transitionOut: "fade",
    sound: ["piano"],
    copy: [
      story.twist.line1,
      story.twist.line2,
      story.twist.call,
      story.twist.request,
      story.twist.question,
      story.twist.action1,
      story.twist.action2,
      story.twist.realization1,
      story.twist.realization2,
    ],
  },
  // 13. GUILT
  {
    id: "guilt.reconnection",
    chapterId: "guilt",
    emotion: "Reconnection",
    palette: "purple",
    typography: "hero",
    animation: "reveal",
    duration: 2.5,
    transitionOut: "fade",
    sound: ["piano"],
    copy: [story.guilt.herThought, ...story.guilt.transformation],
  },
  // 14. PROPOSAL 2
  {
    id: "proposal2.may28",
    chapterId: "proposal2",
    emotion: "Certainty",
    palette: "pink",
    typography: "hero",
    animation: "flash",
    duration: 2.0,
    transitionOut: "fade",
    sound: ["chime"],
    copy: [story.proposal2.date, story.proposal2.meaning],
  },
  // 15. TODAY
  {
    id: "today.peace",
    chapterId: "today",
    emotion: "Peace",
    palette: "gold",
    typography: "large",
    animation: "reveal",
    duration: 2.2,
    transitionOut: "fade",
    sound: ["piano"],
    copy: [story.today.title, story.today.description, story.today.quote],
  },
  // 16. ENDING
  {
    id: "ending.theEnd",
    chapterId: "ending",
    emotion: "Forever",
    palette: "navy",
    typography: "hero",
    animation: "reveal",
    duration: 3.0,
    transitionOut: "fade",
    sound: ["piano"],
    copy: [...story.ending.lines, story.ending.theEnd],
  },
];
