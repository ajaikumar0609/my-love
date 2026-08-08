import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { story } from "@/lib/story-content";
import { ChapterShell, Heartbeat, useGsap } from "../primitives";
import { useAmbientBed } from "../sound";
import type { ChapterProps } from "./act-one";

export function ActTwo({ activeIndex, onActive }: { activeIndex: number, onActive: (id: string, index: number) => void }) {
  return (
    <>
      <ChapterConfession index={6} isActive={activeIndex === 6} onActive={onActive} />
      <ChapterEscape index={7} isActive={activeIndex === 7} onActive={onActive} />
      <ChapterTurningPoint index={8} isActive={activeIndex === 8} onActive={onActive} />
      <ChapterProposal1 index={9} isActive={activeIndex === 9} onActive={onActive} />
      <ChapterBreakup index={10} isActive={activeIndex === 10} onActive={onActive} />
      <ChapterWaitingBus index={11} isActive={activeIndex === 11} onActive={onActive} />
    </>
  );
}

/* ════════════════════════════════════════════════════════════
   6. SEPTEMBER 11, 2023 💥 — The Interview & Confession
   100% Scroll Scrubbed Timeline
   ════════════════════════════════════════════════════════════ */

export function ChapterConfession({ index, isActive, onActive }: ChapterProps) {
  useGsap();
  const ref = useRef<HTMLDivElement>(null);
  useAmbientBed(isActive, "heartbeat");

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

      const dateEl = el.querySelector("[data-conf-date]");
      if (dateEl) {
        tl.fromTo(dateEl, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 1.5 });
        tl.to(dateEl, { opacity: 0, y: -20, filter: "blur(6px)", duration: 0.8 }, "+=0.5");
      }

      const qEls = el.querySelectorAll<HTMLElement>("[data-conf-q]");
      qEls.forEach((q) => {
        tl.fromTo(q, { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 1.2 });
        tl.to(q, { opacity: 0, y: -15, duration: 0.6 }, "+=0.6");
      });

      const ajaiEl = el.querySelector("[data-conf-ajai]");
      if (ajaiEl) {
        tl.fromTo(ajaiEl, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 1.2 });
        tl.to(ajaiEl, { opacity: 0, y: -15, duration: 0.8 }, "+=0.6");
      }

      const textEl = el.querySelector("[data-conf-text]");
      if (textEl) {
        tl.fromTo(
          textEl,
          { opacity: 0, scale: 0.85, filter: "blur(14px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 2.2, ease: "power2.out" }
        );
      }

      const emoEl = el.querySelector("[data-conf-emo]");
      if (emoEl) {
        tl.fromTo(emoEl, { opacity: 0, y: 15 }, { opacity: 0.75, y: 0, duration: 1.0 }, "-=0.6");
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <ChapterShell id="confession" index={index} onActive={onActive} bgMedia={{ url: "/media/07%20jan%202024.jpeg", type: "photo" }}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 65% 55% at 50% 50%, oklch(0.38 0.14 75 / 35%), transparent 70%)",
        }}
      />

      <div ref={ref} className="relative z-10 flex h-full w-full flex-col items-center justify-center max-w-xl px-6">
        <h2
          data-conf-date
          className="story-impact absolute leading-none text-ink opacity-0"
          style={{ fontSize: "clamp(3.5rem, 12vw, 10rem)" }}
        >
          {story.confession.date}
        </h2>

        <div className="absolute flex flex-col items-center justify-center w-full">
          {story.confession.questions.map((q, i) => (
            <p
              key={i}
              data-conf-q
              className="story-hero absolute text-center text-ink opacity-0 font-serif italic"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3.2rem)" }}
            >
              {q}
            </p>
          ))}
        </div>

        <p
          data-conf-ajai
          className="story-hero absolute text-center text-ink-soft opacity-0"
          style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.8rem)" }}
        >
          {story.confession.ajaiResponse}
        </p>

        <div className="absolute flex flex-col items-center justify-center text-center">
          <p
            data-conf-text
            className="story-hero story-glow-gold text-ink opacity-0 whitespace-pre-line"
            style={{ fontSize: "clamp(2rem, 5.5vw, 4.5rem)", lineHeight: 1.15 }}
          >
            {story.confession.confessionText}
          </p>
          <p
            data-conf-emo
            className="story-whisper mt-6 opacity-0 text-[0.52rem] tracking-[0.4em]"
          >
            {story.confession.emotion}
          </p>
        </div>
      </div>
    </ChapterShell>
  );
}

/* ════════════════════════════════════════════════════════════
   7. ESCAPE MODE — Excuses → Persistence → Love's lesson
   100% Scroll Scrubbed Timeline
   ════════════════════════════════════════════════════════════ */

export function ChapterEscape({ index, isActive, onActive }: ChapterProps) {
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

      const excuses = el.querySelectorAll<HTMLElement>("[data-escape-excuse]");
      excuses.forEach((ex) => {
        tl.fromTo(ex, { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 1.2 });
        tl.to(ex, { opacity: 0, y: -15, duration: 0.8 }, "+=0.6");
      });

      const pers = el.querySelector("[data-escape-pers]");
      if (pers) {
        tl.fromTo(
          pers,
          { opacity: 0, y: 30, filter: "blur(8px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.8 }
        );
        tl.to(pers, { opacity: 0, y: -20, filter: "blur(6px)", duration: 1.0 }, "+=0.8");
      }

      const lesson = el.querySelector("[data-escape-lesson]");
      if (lesson) {
        tl.fromTo(
          lesson,
          { opacity: 0, scale: 0.88, filter: "blur(12px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 2.2, ease: "power2.out" }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <ChapterShell id="escape" index={index} onActive={onActive} bgMedia={{ url: "/media/5%20hours%20bus%20stand.mp4", type: "video" }}>
      <div ref={ref} className="relative z-10 flex h-full w-full flex-col items-center justify-center max-w-xl px-6">
        <div className="absolute flex flex-col items-center justify-center w-full">
          {story.escape.ajaiExcuse.map((ex, i) => (
            <p
              key={i}
              data-escape-excuse
              className="story-hero absolute text-center text-ink-soft opacity-0"
              style={{ fontSize: "clamp(1.6rem, 4vw, 3rem)" }}
            >
              {ex}
            </p>
          ))}
        </div>

        <p
          data-escape-pers
          className="story-hero absolute max-w-xl text-center text-ink opacity-0"
          style={{ fontSize: "clamp(1.3rem, 2.8vw, 2.2rem)", lineHeight: 1.4 }}
        >
          {story.escape.herPersistence}
        </p>

        <p
          data-escape-lesson
          className="story-hero story-glow-rose absolute text-center text-ink opacity-0 max-w-xl"
          style={{ fontSize: "clamp(1.6rem, 4.2vw, 3.5rem)", lineHeight: 1.25 }}
        >
          {story.escape.lesson}
        </p>
      </div>
    </ChapterShell>
  );
}

/* ════════════════════════════════════════════════════════════
   8. THE TURNING POINT — RESPECT → CARE → LOVE Typography Evolve
   100% Scroll Scrubbed Timeline
   ════════════════════════════════════════════════════════════ */

export function ChapterTurningPoint({ index, isActive, onActive }: ChapterProps) {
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

      const ctxEl = el.querySelector("[data-turn-context]");
      if (ctxEl) {
        tl.fromTo(ctxEl, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.5 });
        tl.to(ctxEl, { opacity: 0, y: -20, filter: "blur(6px)", duration: 0.8 }, "+=0.6");
      }

      const realEl = el.querySelector("[data-turn-realization]");
      if (realEl) {
        tl.fromTo(
          realEl,
          { opacity: 0, scale: 0.88, filter: "blur(10px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.8 }
        );
        tl.to(realEl, { opacity: 0, y: -20, filter: "blur(6px)", duration: 0.8 }, "+=0.6");
      }

      const w1 = el.querySelector("[data-word-respect]");
      const w2 = el.querySelector("[data-word-care]");
      const w3 = el.querySelector("[data-word-love]");

      if (w1 && w2 && w3) {
        // 1. RESPECT — distant neutral gray
        tl.fromTo(
          w1,
          { opacity: 0, scale: 0.7, letterSpacing: "0.5em" },
          { opacity: 0.8, scale: 1, letterSpacing: "0.3em", duration: 1.5 }
        );
        tl.to(w1, { opacity: 0, scale: 0.8, duration: 0.8 }, "+=0.5");

        // 2. CARE — moving closer, warm amber
        tl.fromTo(
          w2,
          { opacity: 0, scale: 0.85, letterSpacing: "0.2em" },
          { opacity: 0.9, scale: 1.2, letterSpacing: "0.1em", duration: 1.5 }
        );
        tl.to(w2, { opacity: 0, scale: 1.0, duration: 0.8 }, "+=0.5");

        // 3. LOVE — warm rose gold glowing
        tl.fromTo(
          w3,
          { opacity: 0, scale: 0.6, filter: "blur(16px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 2.2, ease: "power2.out" }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <ChapterShell id="turning-point" index={index} onActive={onActive} bgMedia={{ url: "/media/campus%20sunset%20today.jpeg", type: "photo" }}>
      <div ref={ref} className="relative z-10 flex h-full w-full flex-col items-center justify-center max-w-xl px-6">
        <p
          data-turn-context
          className="story-hero absolute max-w-xl text-center text-ink-soft opacity-0"
          style={{ fontSize: "clamp(1.3rem, 2.8vw, 2.2rem)", lineHeight: 1.4 }}
        >
          {story.turningPoint.context}
        </p>

        <p
          data-turn-realization
          className="story-hero story-glow-gold absolute text-center text-ink opacity-0"
          style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)" }}
        >
          {story.turningPoint.ajaiRealization}
        </p>

        <div className="absolute flex flex-col items-center justify-center">
          <span
            data-word-respect
            className="story-whisper absolute text-center opacity-0 font-sans tracking-[0.4em]"
            style={{ fontSize: "clamp(1.5rem, 4vw, 3rem)", color: "var(--ink-faint)" }}
          >
            RESPECT
          </span>

          <span
            data-word-care
            className="story-hero absolute text-center opacity-0 font-serif"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", color: "var(--gold)" }}
          >
            CARE
          </span>

          <span
            data-word-love
            className="story-hero story-glow-rose absolute text-center opacity-0"
            style={{ fontSize: "clamp(5rem, 18vw, 15rem)", color: "var(--ink)" }}
          >
            LOVE
          </span>
        </div>
      </div>
    </ChapterShell>
  );
}

/* ════════════════════════════════════════════════════════════
   9. JANUARY 7, 2024 ❤️ — First Official Proposal
   100% Scroll Scrubbed Timeline
   ════════════════════════════════════════════════════════════ */

export function ChapterProposal1({ index, isActive, onActive }: ChapterProps) {
  useGsap();
  const ref = useRef<HTMLDivElement>(null);
  useAmbientBed(isActive, "heartbeat");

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

      const dateEl = el.querySelector("[data-prop1-date]");
      if (dateEl) {
        tl.fromTo(
          dateEl,
          { opacity: 0, scale: 0.7, filter: "blur(12px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 2.0, ease: "power2.out" }
        );
      }

      const resEl = el.querySelector("[data-prop1-result]");
      if (resEl) {
        tl.fromTo(
          resEl,
          { opacity: 0, y: 20 },
          { opacity: 0.85, y: 0, duration: 1.2 },
          "-=0.8"
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <ChapterShell id="proposal1" index={index} onActive={onActive} bgMedia={{ url: "/media/07%20jan%202024.jpeg", type: "photo" }}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 65% 55% at 50% 50%, oklch(0.55 0.18 15 / 35%), transparent 65%)",
          filter: "blur(40px)",
        }}
      />

      <div ref={ref} className="relative z-10 flex h-full w-full flex-col items-center justify-center max-w-xl px-6">
        <Heartbeat active={isActive}>
          <h2
            data-prop1-date
            className="story-impact story-glow-rose leading-none text-ink text-center opacity-0"
            style={{ fontSize: "clamp(3.5rem, 14vw, 12rem)" }}
          >
            {story.proposal1.date}
          </h2>
        </Heartbeat>

        <p
          data-prop1-result
          className="story-hero mt-8 text-center text-ink-soft opacity-0 max-w-md"
          style={{ fontSize: "clamp(1.4rem, 3.2vw, 2.4rem)" }}
        >
          {story.proposal1.result}
        </p>
      </div>
    </ChapterShell>
  );
}

/* ════════════════════════════════════════════════════════════
   10. THE DOWNFALL & BREAKUP MONTAGE 📉
   100% Scroll Scrubbed Timeline
   ════════════════════════════════════════════════════════════ */

export function ChapterBreakup({ index, isActive, onActive }: ChapterProps) {
  useGsap();
  const ref = useRef<HTMLDivElement>(null);
  useAmbientBed(isActive, "rain");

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

      const trigEl = el.querySelector("[data-brk-trigger]");
      if (trigEl) {
        tl.fromTo(trigEl, { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 1.2 });
        tl.to(trigEl, { opacity: 0, y: -15, filter: "blur(6px)", duration: 0.8 }, "+=0.6");
      }

      const words = el.querySelectorAll<HTMLElement>("[data-brk-word]");
      words.forEach((w) => {
        tl.fromTo(
          w,
          { opacity: 0, scale: 0.8, filter: "blur(10px)" },
          { opacity: 1, scale: 1.2, filter: "blur(0px)", duration: 1.0, ease: "power2.out" }
        );
        tl.to(w, { opacity: 0, scale: 1.4, filter: "blur(10px)", duration: 0.8 }, "+=0.4");
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <ChapterShell id="breakup" index={index} onActive={onActive}>
      <div ref={ref} className="relative z-10 flex h-full w-full flex-col items-center justify-center max-w-xl px-6">
        <p
          data-brk-trigger
          className="story-hero absolute text-center text-ink-soft opacity-0"
          style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.8rem)" }}
        >
          {story.breakup.trigger}
        </p>

        <div className="absolute flex flex-col items-center justify-center">
          {story.breakup.montage.map((w, i) => (
            <span
              key={i}
              data-brk-word
              className="story-impact absolute text-center text-ink opacity-0"
              style={{ fontSize: "clamp(4rem, 16vw, 14rem)", letterSpacing: "0.08em" }}
            >
              {w}
            </span>
          ))}
        </div>
      </div>
    </ChapterShell>
  );
}

/* ════════════════════════════════════════════════════════════
   11. WAITING WITHOUT HER KNOWING — 5 Hours at Bus Stand
   100% Scroll Scrubbed Timeline
   ════════════════════════════════════════════════════════════ */

export function ChapterWaitingBus({ index, isActive, onActive }: ChapterProps) {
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

      const durEl = el.querySelector("[data-wait-dur]");
      if (durEl) {
        tl.fromTo(durEl, { opacity: 0, scale: 0.8 }, { opacity: 0.9, scale: 1, duration: 1.5 });
        tl.to(durEl, { opacity: 0, y: -20, filter: "blur(6px)", duration: 0.8 }, "+=0.6");
      }

      const storyEl = el.querySelector("[data-wait-story]");
      if (storyEl) {
        tl.fromTo(
          storyEl,
          { opacity: 0, y: 30, filter: "blur(8px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.8 }
        );
        tl.to(storyEl, { opacity: 0, y: -20, filter: "blur(6px)", duration: 0.8 }, "+=0.8");
      }

      const quoteEl = el.querySelector("[data-wait-quote]");
      if (quoteEl) {
        tl.fromTo(
          quoteEl,
          { opacity: 0, scale: 0.9, filter: "blur(10px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 2.2, ease: "power2.out" }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <ChapterShell id="waiting-bus" index={index} onActive={onActive}>
      <div ref={ref} className="relative z-10 flex h-full w-full flex-col items-center justify-center max-w-xl px-6">
        <h2
          data-wait-dur
          className="story-impact absolute leading-none text-ink opacity-0"
          style={{ fontSize: "clamp(4rem, 15vw, 13rem)" }}
        >
          {story.waitingBus.duration}
        </h2>

        <p
          data-wait-story
          className="story-hero absolute max-w-xl text-center text-ink-soft opacity-0 px-6"
          style={{ fontSize: "clamp(1.4rem, 3vw, 2.4rem)", lineHeight: 1.4 }}
        >
          {story.waitingBus.story}
        </p>

        <p
          data-wait-quote
          className="story-hero story-glow-text absolute max-w-md text-center text-ink opacity-0 whitespace-pre-line"
          style={{ fontSize: "clamp(1.8rem, 4.5vw, 3.8rem)", lineHeight: 1.2 }}
        >
          {story.waitingBus.quote}
        </p>
      </div>
    </ChapterShell>
  );
}
