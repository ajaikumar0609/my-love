import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";
import { story } from "@/lib/story-content";
import { ChapterShell, Heartbeat, ParticleField, useGsap } from "../primitives";
import { useAmbientBed } from "../sound";

export type ChapterProps = {
  index: number;
  isActive: boolean;
  onActive: (id: string, index: number) => void;
};

export function ActOne({ activeIndex, onActive }: { activeIndex: number, onActive: (id: string, index: number) => void }) {
  return (
    <>
      <ChapterIntro index={0} isActive={activeIndex === 0} onActive={onActive} />
      <ChapterBus index={1} isActive={activeIndex === 1} onActive={onActive} />
      <ChapterSchoolEnds index={2} isActive={activeIndex === 2} onActive={onActive} />
      <ChapterBirthday index={3} isActive={activeIndex === 3} onActive={onActive} />
      <ChapterFakeId index={4} isActive={activeIndex === 4} onActive={onActive} />
      <ChapterChats index={5} isActive={activeIndex === 5} onActive={onActive} />
    </>
  );
}

/* ════════════════════════════════════════════════════════════
   0. INTRO — Voiceover quotes → Cinematic Title Reveal
   100% Scroll Scrubbed Timeline
   ════════════════════════════════════════════════════════════ */

export function ChapterIntro({ index, isActive, onActive }: ChapterProps) {
  useGsap();
  const wrapRef = useRef<HTMLDivElement>(null);
  useAmbientBed(isActive, "heartbeat");

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const section = el.closest("section");
      if (!section) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      story.intro.lines.forEach((line, i) => {
        const lineEl = el.querySelector(`[data-intro-line="${i}"]`);
        if (lineEl) {
          tl.fromTo(
            lineEl,
            { opacity: 0, y: 25, filter: "blur(10px)" },
            { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.5, ease: "power2.out" }
          );
          tl.to(lineEl, { opacity: 0, y: -15, filter: "blur(8px)", duration: 1.0 }, "+=0.8");
        }
      });

      const titleEl = el.querySelector("[data-intro-title]");
      if (titleEl) {
        tl.fromTo(
          titleEl,
          { opacity: 0, scale: 0.8, filter: "blur(18px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 2.2, ease: "power2.out" }
        );
      }

      const taglineEl = el.querySelector("[data-intro-tagline]");
      if (taglineEl) {
        tl.fromTo(
          taglineEl,
          { opacity: 0, y: 15 },
          { opacity: 0.85, y: 0, duration: 1.2, ease: "power1.out" },
          "-=1.0"
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <ChapterShell id="intro" index={index} onActive={onActive}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.18 0.04 280 / 60%), transparent 75%)",
        }}
      />

      <div ref={wrapRef} className="relative z-10 flex h-full w-full flex-col items-center justify-center">
        {story.intro.lines.map((line, i) => (
          <p
            key={i}
            data-intro-line={i}
            className="story-hero absolute text-center text-ink-soft max-w-2xl px-6 opacity-0"
            style={{ fontSize: "clamp(1.4rem, 3.5vw, 2.8rem)", lineHeight: 1.25 }}
          >
            {line}
          </p>
        ))}

        <div data-intro-title className="absolute flex flex-col items-center opacity-0 px-4">
          <Heartbeat active={isActive}>
            <h1
              className="story-hero story-glow-rose text-ink text-center leading-none"
              style={{ fontSize: "clamp(3rem, 10vw, 8.5rem)", letterSpacing: "-0.04em" }}
            >
              {story.intro.title}
            </h1>
          </Heartbeat>
          <p
            data-intro-tagline
            className="mt-6 font-sans text-center text-ink-soft text-[clamp(0.75rem,1.4vw,1.1rem)] font-light tracking-[0.12em] whitespace-pre-line opacity-0 max-w-xl"
          >
            {story.intro.tagline}
          </p>
        </div>
      </div>
    </ChapterShell>
  );
}

/* ════════════════════════════════════════════════════════════
   1. SCHOOL BUS (2018–2019) — Sequential Beats with ZERO Collisions
   100% Scroll Scrubbed Timeline
   ════════════════════════════════════════════════════════════ */

export function ChapterBus({ index, isActive, onActive }: ChapterProps) {
  useGsap();
  const ref = useRef<HTMLDivElement>(null);
  useAmbientBed(isActive, "wind");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const section = el.closest("section");
      if (!section) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      // BEAT 1: 2018 Year
      const yearEl = el.querySelector("[data-bus-year]");
      if (yearEl) {
        tl.fromTo(
          yearEl,
          { opacity: 0, scale: 2.8 },
          { opacity: 0.9, scale: 1, duration: 1.6, ease: "power2.out" }
        );
        tl.to(yearEl, { opacity: 0, scale: 0.8, filter: "blur(8px)", duration: 1.0 }, "+=0.6");
      }

      // BEAT 2: Last Seat Description
      const backEl = el.querySelector("[data-bus-back]");
      if (backEl) {
        tl.fromTo(
          backEl,
          { opacity: 0, y: 25, filter: "blur(8px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.5 }
        );
        tl.to(backEl, { opacity: 0, y: -20, filter: "blur(6px)", duration: 1.0 }, "+=0.8");
      }

      // BEAT 3: Front Seat Girl
      const frontEl = el.querySelector("[data-bus-front]");
      if (frontEl) {
        tl.fromTo(
          frontEl,
          { opacity: 0, y: 25, filter: "blur(8px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.5 }
        );
        tl.to(frontEl, { opacity: 0, y: -20, filter: "blur(6px)", duration: 1.0 }, "+=0.8");
      }

      // BEAT 4: "Nalla alaga iruka..." Thought
      const thoughtEl = el.querySelector("[data-bus-thought]");
      if (thoughtEl) {
        tl.fromTo(
          thoughtEl,
          { opacity: 0, scale: 0.85, filter: "blur(10px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.8, ease: "power2.out" }
        );
        tl.to(thoughtEl, { opacity: 0, y: -20, filter: "blur(6px)", duration: 1.0 }, "+=0.8");
      }

      // BEAT 5: Realization Tagline
      const realEl = el.querySelector("[data-bus-realization]");
      if (realEl) {
        tl.fromTo(
          realEl,
          { opacity: 0, y: 15 },
          { opacity: 0.85, y: 0, duration: 1.5, ease: "power1.out" }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <ChapterShell id="bus" index={index} onActive={onActive} bgMedia={{ url: "/media/campus%20sunset%20today.jpeg", type: "photo" }}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 70% 60% at 50% 30%, oklch(0.35 0.08 55 / 35%), transparent 70%)",
        }}
      />

      <div ref={ref} className="relative z-10 flex h-full w-full flex-col items-center justify-center">
        <h2
          data-bus-year
          className="story-impact absolute leading-none text-ink opacity-0"
          style={{ fontSize: "clamp(5rem, 24vw, 20rem)" }}
        >
          {story.bus.yearStart}
        </h2>

        <p
          data-bus-back
          className="story-hero absolute max-w-xl text-center text-ink-soft opacity-0 px-6"
          style={{ fontSize: "clamp(1.3rem, 2.8vw, 2.2rem)", lineHeight: 1.4 }}
        >
          {story.bus.backSeat}
        </p>

        <p
          data-bus-front
          className="story-hero absolute max-w-xl text-center text-ink opacity-0 px-6 font-serif italic"
          style={{ fontSize: "clamp(1.5rem, 3.2vw, 2.6rem)", lineHeight: 1.3 }}
        >
          {story.bus.frontSeat}
        </p>

        <p
          data-bus-thought
          className="story-hero story-glow-gold absolute text-center text-ink opacity-0"
          style={{ fontSize: "clamp(2.5rem, 7vw, 6rem)" }}
        >
          {story.bus.thought}
        </p>

        <p
          data-bus-realization
          className="story-whisper absolute text-center opacity-0 max-w-md text-[0.55rem] tracking-[0.45em] px-6"
        >
          {story.bus.realization}
        </p>
      </div>
    </ChapterShell>
  );
}

/* ════════════════════════════════════════════════════════════
   2. SCHOOL ENDS — 10th Standard ends → Life moved on
   100% Scroll Scrubbed Timeline
   ════════════════════════════════════════════════════════════ */

export function ChapterSchoolEnds({ index, isActive, onActive }: ChapterProps) {
  useGsap();
  const ref = useRef<HTMLDivElement>(null);
  useAmbientBed(isActive, "wind");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const section = el.closest("section");
      if (!section) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      const eventEl = el.querySelector("[data-ends-event]");
      if (eventEl) {
        tl.fromTo(
          eventEl,
          { opacity: 0, y: 30, filter: "blur(10px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.5 }
        );
        tl.to(eventEl, { opacity: 0, y: -20, filter: "blur(8px)", duration: 1.0 }, "+=0.6");
      }

      const actionEl = el.querySelector("[data-ends-action]");
      if (actionEl) {
        tl.fromTo(
          actionEl,
          { opacity: 0, y: 30, filter: "blur(8px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.5 }
        );
        tl.to(actionEl, { opacity: 0, y: -20, filter: "blur(6px)", duration: 1.0 }, "+=0.6");
      }

      const taglineEl = el.querySelector("[data-ends-tagline]");
      if (taglineEl) {
        tl.fromTo(
          taglineEl,
          { opacity: 0, scale: 0.85, filter: "blur(12px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 2.0, ease: "power2.out" }
        );
        tl.to(taglineEl, { opacity: 0, y: -20, duration: 1.0 }, "+=0.8");
      }

      const refEl = el.querySelector("[data-ends-reflection]");
      if (refEl) {
        tl.fromTo(
          refEl,
          { opacity: 0, y: 15 },
          { opacity: 0.75, y: 0, duration: 1.2 }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <ChapterShell id="school-ends" index={index} onActive={onActive} bgMedia={{ url: "/media/5%20hours%20bus%20stand.mp4", type: "video" }}>
      <div ref={ref} className="relative z-10 flex h-full w-full flex-col items-center justify-center">
        <p
          data-ends-event
          className="story-hero absolute text-center text-ink opacity-0"
          style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
        >
          {story.schoolEnds.event}
        </p>

        <p
          data-ends-action
          className="story-hero absolute max-w-xl text-center text-ink-soft opacity-0 px-6"
          style={{ fontSize: "clamp(1.2rem, 2.5vw, 2rem)", lineHeight: 1.4 }}
        >
          {story.schoolEnds.action}
        </p>

        <p
          data-ends-tagline
          className="story-hero absolute text-ink text-center opacity-0"
          style={{ fontSize: "clamp(3rem, 9vw, 7.5rem)" }}
        >
          {story.schoolEnds.tagline}
        </p>

        <p
          data-ends-reflection
          className="story-whisper absolute text-center opacity-0 max-w-lg text-[0.52rem] tracking-[0.45em] px-6"
        >
          {story.schoolEnds.reflection}
        </p>
      </div>
    </ChapterShell>
  );
}

/* ════════════════════════════════════════════════════════════
   3. SEPTEMBER 6, 2023 🎂 — AUTHENTIC INSTAGRAM DM CHAT INTERFACE
   100% Scroll Scrubbed Timeline
   ════════════════════════════════════════════════════════════ */

export function ChapterBirthday({ index, isActive, onActive }: ChapterProps) {
  useGsap();
  const ref = useRef<HTMLDivElement>(null);
  useAmbientBed(isActive, "piano");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const section = el.closest("section");
      if (!section) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      // 1. Date Header (Fast reveal & exit)
      const dateEl = el.querySelector("[data-bday-date]");
      if (dateEl) {
        tl.fromTo(
          dateEl,
          { opacity: 0, scale: 0.85 },
          { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" }
        );
        tl.to(dateEl, { opacity: 0, y: -15, filter: "blur(6px)", duration: 0.35 }, "+=0.1");
      }

      // 2. Instagram Chat Frame reveal (overlaps smoothly)
      const frame = el.querySelector("[data-ig-frame]");
      if (frame) {
        tl.fromTo(
          frame,
          { opacity: 0, y: 25, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power2.out" },
          "<+=0.1"
        );
      }

      // 3. Instagram Story Reply Card
      const storyCard = el.querySelector("[data-ig-story-reply]");
      if (storyCard) {
        tl.fromTo(
          storyCard,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.3 },
          "<+=0.2"
        );
      }

      // 4. Messages scrub in rapidly one after another with 0 scroll delay
      const dialogItems = el.querySelectorAll<HTMLElement>("[data-ig-msg]");
      dialogItems.forEach((msgItem) => {
        tl.fromTo(
          msgItem,
          { opacity: 0, y: 10, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power2.out" },
          "+=0.1"
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <ChapterShell id="birthday" index={index} onActive={onActive} bgMedia={{ url: "/media/07%20jan%202024.jpeg", type: "photo" }}>
      {/* Soft Instagram ambient glow background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 50%, oklch(0.25 0.12 330 / 35%), oklch(0.18 0.08 290 / 25%), transparent 75%)",
        }}
      />

      <div ref={ref} className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4">
        {/* Date Heading */}
        <h2
          data-bday-date
          className="story-impact absolute leading-none text-ink opacity-0 text-center"
          style={{ fontSize: "clamp(3rem, 10vw, 8.5rem)" }}
        >
          {story.birthday.date}
        </h2>

        {/* Authentic Instagram DM Mobile Phone Frame */}
        <div
          data-ig-frame
          className="relative w-full max-w-[350px] sm:max-w-[390px] h-[540px] sm:h-[600px] rounded-[2.4rem] border border-white/15 bg-black shadow-[0_30px_90px_-20px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col opacity-0"
        >
          {/* Instagram Header Bar */}
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/10 bg-neutral-900/90 backdrop-blur-md shrink-0">
            <div className="flex items-center gap-3">
              <span className="text-white/70 text-lg cursor-pointer">‹</span>
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[2px]">
                  <div className="w-full h-full rounded-full bg-neutral-800 flex items-center justify-center text-white text-xs font-semibold">
                    N
                  </div>
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-black" />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-sans font-semibold text-white text-xs tracking-tight">
                  {story.birthday.username}
                </span>
                <span className="font-sans text-[0.62rem] text-white/50">
                  {story.birthday.userStatus}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-white/80 text-sm">
              <span>📞</span>
              <span>🎥</span>
              <span>ℹ️</span>
            </div>
          </div>

          {/* Instagram Chat Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3.5 scrollbar-none">
            {/* Story Reply Preview Card */}
            <div
              data-ig-story-reply
              className="self-center my-1 rounded-2xl bg-neutral-900/80 border border-white/10 p-3 max-w-[85%] flex items-center gap-3 opacity-0"
            >
              <div className="w-10 h-10 rounded-lg bg-pink-500/20 border border-pink-500/40 flex items-center justify-center text-pink-400 text-lg">
                🎂
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[0.65rem] font-sans text-pink-400 font-medium">
                  {story.birthday.storyReplyText}
                </span>
                <span className="text-xs font-sans text-white/90 font-light">
                  {story.birthday.notification}
                </span>
              </div>
            </div>

            {/* Conversation Dialog Bubbles */}
            {story.birthday.dialog.map((d, i) => (
              <div
                key={i}
                data-ig-msg
                className={cn(
                  "flex flex-col max-w-[82%] opacity-0 transition-all",
                  d.speaker === "Ajai" ? "self-end items-end" : "self-start items-start"
                )}
              >
                <div
                  className={cn(
                    "px-4 py-2.5 text-[0.88rem] font-sans leading-snug break-words shadow-sm",
                    d.speaker === "Ajai"
                      ? "bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white rounded-[20px] rounded-tr-xs"
                      : "bg-[#262626] text-white rounded-[20px] rounded-tl-xs border border-white/5"
                  )}
                >
                  <p className="whitespace-pre-line">{d.text}</p>
                </div>
                <span className="text-[0.58rem] text-white/40 font-sans mt-1 px-1">
                  {d.time}
                </span>
              </div>
            ))}
          </div>

          {/* Instagram Footer Bar */}
          <div className="p-3 border-t border-white/10 bg-neutral-900/90 backdrop-blur-md flex items-center gap-3 shrink-0">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs">
              📷
            </div>
            <div className="flex-1 bg-neutral-800/80 rounded-full px-4 py-2 text-xs text-white/40 font-sans">
              Message...
            </div>
            <span className="text-white/60 text-sm">🎙️</span>
            <span className="text-white/60 text-sm">🖼️</span>
            <span className="text-rose-500 text-sm">❤️</span>
          </div>
        </div>
      </div>
    </ChapterShell>
  );
}

/* ════════════════════════════════════════════════════════════
   4. FAKE ID 😂 — Suspicion → Voice Note → Video Call Reveal
   100% Scroll Scrubbed Timeline
   ════════════════════════════════════════════════════════════ */

export function ChapterFakeId({ index, isActive, onActive }: ChapterProps) {
  useGsap();
  const ref = useRef<HTMLDivElement>(null);
  useAmbientBed(isActive, "piano");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const section = el.closest("section");
      if (!section) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      const q1 = el.querySelector("[data-fake-q1]");
      if (q1) {
        tl.fromTo(q1, { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 1.2 });
        tl.to(q1, { opacity: 0, y: -15, duration: 0.8 }, "+=0.6");
      }

      const r1 = el.querySelector("[data-fake-r1]");
      if (r1) {
        tl.fromTo(r1, { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 1.2 });
        tl.to(r1, { opacity: 0, y: -15, duration: 0.8 }, "+=0.6");
      }

      const steps = el.querySelectorAll<HTMLElement>("[data-fake-step]");
      steps.forEach((step) => {
        tl.fromTo(step, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 1.0 });
        tl.to(step, { opacity: 0, scale: 1.1, duration: 0.6 }, "+=0.4");
      });

      const reveal = el.querySelector("[data-fake-reveal]");
      if (reveal) {
        tl.fromTo(
          reveal,
          { opacity: 0, scale: 0.8, filter: "blur(12px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 2.0, ease: "power2.out" }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <ChapterShell id="fake-id" index={index} onActive={onActive} bgMedia={{ url: "/media/first%20video%20call.jpeg", type: "photo" }}>
      <div ref={ref} className="relative z-10 flex h-full w-full flex-col items-center justify-center max-w-lg px-6">
        <p
          data-fake-q1
          className="story-hero absolute text-center text-ink opacity-0"
          style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.8rem)" }}
        >
          {story.fakeId.ajaiQuery}
        </p>

        <p
          data-fake-r1
          className="story-hero absolute text-center text-ink-soft opacity-0"
          style={{ fontSize: "clamp(1.8rem, 4vw, 3.2rem)" }}
        >
          {story.fakeId.herReply}
        </p>

        <div className="absolute flex flex-col items-center justify-center">
          {story.fakeId.progression.map((s, i) => (
            <p
              key={i}
              data-fake-step
              className="story-whisper absolute text-center opacity-0 text-[0.65rem] tracking-[0.4em]"
            >
              {s}
            </p>
          ))}
        </div>

        <div data-fake-reveal className="absolute flex flex-col items-center justify-center opacity-0">
          <p className="story-hero text-center text-ink text-[clamp(1.4rem,3vw,2.4rem)] mb-4">
            {story.fakeId.reveal}
          </p>
          <p className="story-hero story-glow-text text-center text-ink text-[clamp(2rem,5vw,4.2rem)]">
            {story.fakeId.ajaiReaction}
          </p>
        </div>
      </div>
    </ChapterShell>
  );
}

/* ════════════════════════════════════════════════════════════
   5. CONVERSATIONS — AUTHENTIC INSTAGRAM LATE NIGHT DM
   100% Scroll Scrubbed Timeline
   ════════════════════════════════════════════════════════════ */

export function ChapterChats({ index, isActive, onActive }: ChapterProps) {
  useGsap();
  const ref = useRef<HTMLDivElement>(null);
  useAmbientBed(isActive, "piano");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const section = el.closest("section");
      if (!section) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      const frame = el.querySelector("[data-chat-frame]");
      if (frame) {
        tl.fromTo(
          frame,
          { opacity: 0, y: 25, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power2.out" }
        );
      }

      const notes = el.querySelectorAll<HTMLElement>("[data-chat-msg]");
      notes.forEach((note) => {
        tl.fromTo(
          note,
          { opacity: 0, y: 10, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power2.out" },
          "+=0.1"
        );
      });

      const status = el.querySelector("[data-chat-status]");
      if (status) {
        tl.fromTo(
          status,
          { opacity: 0, y: 10 },
          { opacity: 0.85, y: 0, duration: 0.4 },
          "+=0.1"
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <ChapterShell id="chats" index={index} onActive={onActive} bgMedia={{ url: "/media/5%20hours%20bus%20stand.mp4", type: "video" }}>
      <div ref={ref} className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4">
        {/* Authentic Instagram DM Mobile Phone Frame */}
        <div
          data-chat-frame
          className="relative w-full max-w-[350px] sm:max-w-[390px] h-[520px] sm:h-[580px] rounded-[2.4rem] border border-white/15 bg-black shadow-[0_30px_90px_-20px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col opacity-0"
        >
          {/* Instagram Header Bar */}
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/10 bg-neutral-900/90 backdrop-blur-md shrink-0">
            <div className="flex items-center gap-3">
              <span className="text-white/70 text-lg cursor-pointer">‹</span>
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[2px]">
                  <div className="w-full h-full rounded-full bg-neutral-800 flex items-center justify-center text-white text-xs font-semibold">
                    N
                  </div>
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-black" />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-sans font-semibold text-white text-xs tracking-tight">
                  {story.chats.username}
                </span>
                <span className="font-sans text-[0.62rem] text-white/50">
                  {story.chats.userStatus}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-white/80 text-sm">
              <span>📞</span>
              <span>🎥</span>
              <span>ℹ️</span>
            </div>
          </div>

          {/* Instagram Chat Messages Stream */}
          <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3 scrollbar-none">
            <div className="text-center my-2">
              <span className="text-[0.6rem] font-sans tracking-widest uppercase text-white/30">
                Midnight Conversations
              </span>
            </div>

            {story.chats.notes.map((n, i) => (
              <div
                key={i}
                data-chat-msg
                className={cn(
                  "flex flex-col max-w-[82%] opacity-0 transition-all",
                  n.speaker === "Ajai" ? "self-end items-end" : "self-start items-start"
                )}
              >
                <div
                  className={cn(
                    "px-4 py-2.5 text-[0.88rem] font-sans leading-snug break-words shadow-sm",
                    n.speaker === "Ajai"
                      ? "bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white rounded-[20px] rounded-tr-xs"
                      : "bg-[#262626] text-white rounded-[20px] rounded-tl-xs border border-white/5"
                  )}
                >
                  <p>{n.text}</p>
                </div>
                <span className="text-[0.58rem] text-white/40 font-sans mt-1 px-1">
                  {n.time}
                </span>
              </div>
            ))}

            <p
              data-chat-status
              className="text-center text-[0.62rem] font-sans tracking-[0.25em] text-pink-400/90 uppercase mt-4 opacity-0"
            >
              {story.chats.loveStatus}
            </p>
          </div>

          {/* Instagram Footer Bar */}
          <div className="p-3 border-t border-white/10 bg-neutral-900/90 backdrop-blur-md flex items-center gap-3 shrink-0">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs">
              📷
            </div>
            <div className="flex-1 bg-neutral-800/80 rounded-full px-4 py-2 text-xs text-white/40 font-sans">
              Message...
            </div>
            <span className="text-white/60 text-sm">🎙️</span>
            <span className="text-white/60 text-sm">🖼️</span>
            <span className="text-rose-500 text-sm">❤️</span>
          </div>
        </div>
      </div>
      {isActive && <ParticleField mode="float" count={30} className="opacity-35" />}
    </ChapterShell>
  );
}
