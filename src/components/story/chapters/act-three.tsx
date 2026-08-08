import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";
import { story, memories, type MediaItem } from "@/lib/story-content";
import { ChapterShell, Heartbeat, useGsap } from "../primitives";
import { useAmbientBed, useSound } from "../sound";
import type { ChapterProps } from "./act-one";

export function ActThree({ activeIndex, onActive }: { activeIndex: number, onActive: (id: string, index: number) => void }) {
  return (
    <>
      <ChapterTwist index={12} isActive={activeIndex === 12} onActive={onActive} />
      <ChapterGuilt index={13} isActive={activeIndex === 13} onActive={onActive} />
      <ChapterProposal2 index={14} isActive={activeIndex === 14} onActive={onActive} />
      <ChapterToday index={15} isActive={activeIndex === 15} onActive={onActive} />
      <ChapterEnding index={16} isActive={activeIndex === 16} onActive={onActive} />
      <MemoriesGallery />
    </>
  );
}

/* ════════════════════════════════════════════════════════════
   12. THE TWIST — PURE TRUST (No money graphics, pure emotion)
   100% Scroll Scrubbed Timeline with Exact Approved Text
   ════════════════════════════════════════════════════════════ */

export function ChapterTwist({ index, isActive, onActive }: ChapterProps) {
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

      // BEAT 1: "Sila neram namma oruthar mela vechurukkura nambikkaiya..."
      const line1 = el.querySelector("[data-tws-l1]");
      if (line1) {
        tl.fromTo(line1, { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 1.2 });
        tl.to(line1, { opacity: 0, y: -15, duration: 0.8 }, "+=0.6");
      }

      // BEAT 2: "Avanga ketkaama irundhaalum, oru chinna moment test pannidum."
      const line2 = el.querySelector("[data-tws-l2]");
      if (line2) {
        tl.fromTo(line2, { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 1.2 });
        tl.to(line2, { opacity: 0, y: -15, duration: 0.8 }, "+=0.6");
      }

      // BEAT 3: Ava konjam thayangitu call pannina.
      const call = el.querySelector("[data-tws-call]");
      if (call) {
        tl.fromTo(call, { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 1.2 });
        tl.to(call, { opacity: 0, y: -15, duration: 0.8 }, "+=0.6");
      }

      // BEAT 4: "Konjam cash venum..."
      const req = el.querySelector("[data-tws-req]");
      if (req) {
        tl.fromTo(req, { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 1.2 });
        tl.to(req, { opacity: 0, y: -15, duration: 0.8 }, "+=0.6");
      }

      // BEAT 5: "Evalo venum?" (Strongest moment)
      const q = el.querySelector("[data-tws-q]");
      if (q) {
        tl.fromTo(
          q,
          { opacity: 0, scale: 0.85, filter: "blur(10px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.8 }
        );
        tl.to(q, { opacity: 0, y: -15, duration: 0.8 }, "+=0.6");
      }

      // BEAT 6: Adhukku mela naan edhuvum kekkala.
      const act1 = el.querySelector("[data-tws-act1]");
      if (act1) {
        tl.fromTo(act1, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.2 });
        tl.to(act1, { opacity: 0, y: -15, duration: 0.6 }, "+=0.4");
      }

      // BEAT 7: Anupitten.
      const act2 = el.querySelector("[data-tws-act2]");
      if (act2) {
        tl.fromTo(act2, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 1.2 });
        tl.to(act2, { opacity: 0, y: -15, duration: 0.6 }, "+=0.4");
      }

      // BEAT 8: "Ava ketadhu kaasu illa."
      const r1 = el.querySelector("[data-tws-r1]");
      if (r1) {
        tl.fromTo(r1, { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 1.5 });
        tl.to(r1, { opacity: 0, y: -15, filter: "blur(6px)", duration: 0.8 }, "+=0.6");
      }

      // BEAT 9: "Ava kandadhu... naan." (Warm light expands)
      const r2 = el.querySelector("[data-tws-r2]");
      const bloom = el.querySelector("[data-tws-bloom]");
      if (r2 && bloom) {
        tl.fromTo(bloom, { opacity: 0, scale: 0.5 }, { opacity: 0.7, scale: 1.2, duration: 2.2 }, "-=0.2");
        tl.fromTo(
          r2,
          { opacity: 0, scale: 0.88, filter: "blur(14px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 2.5, ease: "power2.out" },
          "-=2.0"
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <ChapterShell id="twist" index={index} onActive={onActive} bgMedia={{ url: "/media/first%20video%20call.jpeg", type: "photo" }}>
      {/* Warm emotional expansion bloom */}
      <div
        data-tws-bloom
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-1000"
        style={{
          background: "radial-gradient(ellipse 75% 65% at 50% 50%, oklch(0.85 0.16 75 / 30%), transparent 70%)",
          filter: "blur(50px)",
        }}
      />

      <div ref={ref} className="relative z-10 flex h-full w-full flex-col items-center justify-center max-w-xl px-6">
        <p
          data-tws-l1
          className="story-hero absolute text-center text-ink-soft opacity-0 max-w-md"
          style={{ fontSize: "clamp(1.4rem, 3.2vw, 2.4rem)", lineHeight: 1.3 }}
        >
          {story.twist.line1}
        </p>

        <p
          data-tws-l2
          className="story-hero absolute text-center text-ink-soft opacity-0 max-w-md"
          style={{ fontSize: "clamp(1.4rem, 3.2vw, 2.4rem)", lineHeight: 1.3 }}
        >
          {story.twist.line2}
        </p>

        <p
          data-tws-call
          className="story-hero absolute text-center text-ink opacity-0"
          style={{ fontSize: "clamp(1.6rem, 3.8vw, 3rem)" }}
        >
          {story.twist.call}
        </p>

        <p
          data-tws-req
          className="story-hero absolute text-center text-ink opacity-0 font-serif italic"
          style={{ fontSize: "clamp(1.8rem, 4.2vw, 3.4rem)" }}
        >
          {story.twist.request}
        </p>

        <p
          data-tws-q
          className="story-hero story-glow-gold absolute text-center text-ink opacity-0"
          style={{ fontSize: "clamp(2.4rem, 6vw, 5rem)" }}
        >
          {story.twist.question}
        </p>

        <p
          data-tws-act1
          className="story-hero absolute text-center text-ink-soft opacity-0 max-w-md"
          style={{ fontSize: "clamp(1.4rem, 3vw, 2.4rem)" }}
        >
          {story.twist.action1}
        </p>

        <p
          data-tws-act2
          className="story-hero absolute text-center text-ink opacity-0"
          style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
        >
          {story.twist.action2}
        </p>

        <p
          data-tws-r1
          className="story-hero absolute text-center text-ink-soft opacity-0"
          style={{ fontSize: "clamp(1.8rem, 4.2vw, 3.5rem)" }}
        >
          {story.twist.realization1}
        </p>

        <p
          data-tws-r2
          className="story-hero story-glow-rose absolute text-center text-ink opacity-0 max-w-md"
          style={{ fontSize: "clamp(2.5rem, 6.5vw, 5.5rem)", lineHeight: 1.15 }}
        >
          {story.twist.realization2}
        </p>
      </div>
    </ChapterShell>
  );
}

/* ════════════════════════════════════════════════════════════
   13. GUILT & RECONNECTION — Mirror Transformation:
   HATRED → RESPECT → FRIENDSHIP → LOVE
   100% Scroll Scrubbed Timeline
   ════════════════════════════════════════════════════════════ */

export function ChapterGuilt({ index, isActive, onActive }: ChapterProps) {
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

      const thEl = el.querySelector("[data-glt-thought]");
      if (thEl) {
        tl.fromTo(thEl, { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 1.5 });
        tl.to(thEl, { opacity: 0, y: -15, filter: "blur(6px)", duration: 0.8 }, "+=0.6");
      }

      const w0 = el.querySelector("[data-glt-w0]");
      const w1 = el.querySelector("[data-glt-w1]");
      const w2 = el.querySelector("[data-glt-w2]");
      const w3 = el.querySelector("[data-glt-w3]");

      if (w0 && w1 && w2 && w3) {
        tl.fromTo(w0, { opacity: 0, scale: 0.7 }, { opacity: 0.7, scale: 1, duration: 1.2 });
        tl.to(w0, { opacity: 0, scale: 0.8, duration: 0.6 }, "+=0.4");

        tl.fromTo(w1, { opacity: 0, scale: 0.8 }, { opacity: 0.8, scale: 1.1, duration: 1.2 });
        tl.to(w1, { opacity: 0, scale: 0.9, duration: 0.6 }, "+=0.4");

        tl.fromTo(w2, { opacity: 0, scale: 0.85 }, { opacity: 0.9, scale: 1.2, duration: 1.2 });
        tl.to(w2, { opacity: 0, scale: 1.0, duration: 0.6 }, "+=0.4");

        tl.fromTo(
          w3,
          { opacity: 0, scale: 0.6, filter: "blur(16px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 2.2, ease: "power2.out" }
        );
      }

      const echoEl = el.querySelector("[data-glt-echo]");
      if (echoEl) {
        tl.fromTo(echoEl, { opacity: 0, y: 15 }, { opacity: 0.65, y: 0, duration: 1.0 }, "-=0.6");
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <ChapterShell id="guilt" index={index} onActive={onActive} bgMedia={{ url: "/media/5%20hours%20bus%20stand.mp4", type: "video" }}>
      <div ref={ref} className="relative z-10 flex h-full w-full flex-col items-center justify-center max-w-xl px-6">
        <p
          data-glt-thought
          className="story-hero absolute text-center text-ink-soft opacity-0"
          style={{ fontSize: "clamp(1.6rem, 3.8vw, 3rem)" }}
        >
          {story.guilt.herThought}
        </p>

        <div className="absolute flex flex-col items-center justify-center">
          <span
            data-glt-w0
            className="story-whisper absolute text-center opacity-0 font-sans tracking-[0.4em]"
            style={{ fontSize: "clamp(1.5rem, 4vw, 3rem)", color: "var(--ink-faint)" }}
          >
            HATRED
          </span>
          <span
            data-glt-w1
            className="story-whisper absolute text-center opacity-0 font-sans tracking-[0.4em]"
            style={{ fontSize: "clamp(1.8rem, 4.5vw, 3.5rem)", color: "var(--ink-soft)" }}
          >
            RESPECT
          </span>
          <span
            data-glt-w2
            className="story-hero absolute text-center opacity-0 font-serif"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", color: "var(--gold)" }}
          >
            FRIENDSHIP
          </span>
          <span
            data-glt-w3
            className="story-hero story-glow-rose absolute text-center opacity-0"
            style={{ fontSize: "clamp(5rem, 18vw, 15rem)", color: "var(--ink)" }}
          >
            LOVE
          </span>
        </div>

        <p
          data-glt-echo
          className="story-whisper absolute bottom-14 text-center opacity-0 text-[0.52rem] tracking-[0.45em]"
        >
          {story.guilt.echo}
        </p>
      </div>
    </ChapterShell>
  );
}

/* ════════════════════════════════════════════════════════════
   14. MAY 28 🌸 — The Real Proposal
   100% Scroll Scrubbed Timeline
   ════════════════════════════════════════════════════════════ */

export function ChapterProposal2({ index, isActive, onActive }: ChapterProps) {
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

      const demEl = el.querySelector("[data-prop2-dem]");
      if (demEl) {
        tl.fromTo(demEl, { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 1.2 });
        tl.to(demEl, { opacity: 0, y: -15, duration: 0.8 }, "+=0.6");
      }

      const dateEl = el.querySelector("[data-prop2-date]");
      if (dateEl) {
        tl.fromTo(
          dateEl,
          { opacity: 0, scale: 0.7, filter: "blur(14px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 2.0, ease: "power2.out" }
        );
      }

      const meanEl = el.querySelector("[data-prop2-meaning]");
      if (meanEl) {
        tl.fromTo(
          meanEl,
          { opacity: 0, y: 20 },
          { opacity: 0.85, y: 0, duration: 1.2 },
          "-=0.8"
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <ChapterShell id="proposal2" index={index} onActive={onActive} bgMedia={{ url: "/media/07%20jan%202024.jpeg", type: "photo" }}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 70% 60% at 50% 50%, oklch(0.72 0.18 8 / 40%), transparent 68%)",
          filter: "blur(36px)",
        }}
      />

      <div ref={ref} className="relative z-10 flex h-full w-full flex-col items-center justify-center max-w-xl px-6">
        <p
          data-prop2-dem
          className="story-hero absolute text-center text-ink-soft opacity-0"
          style={{ fontSize: "clamp(1.6rem, 3.8vw, 3rem)" }}
        >
          {story.proposal2.herDemand}
        </p>

        <div className="absolute flex flex-col items-center justify-center">
          <Heartbeat active={isActive}>
            <h2
              data-prop2-date
              className="story-impact story-glow-rose leading-none text-ink text-center opacity-0"
              style={{ fontSize: "clamp(4rem, 16vw, 13rem)" }}
            >
              {story.proposal2.date}
            </h2>
          </Heartbeat>

          <p
            data-prop2-meaning
            className="story-hero mt-6 text-center text-ink-soft opacity-0 max-w-md"
            style={{ fontSize: "clamp(1.3rem, 2.8vw, 2.2rem)" }}
          >
            {story.proposal2.meaning}
          </p>
        </div>
      </div>
    </ChapterShell>
  );
}

/* ════════════════════════════════════════════════════════════
   15. TODAY ✨ — Present Day at College
   100% Scroll Scrubbed Timeline
   ════════════════════════════════════════════════════════════ */

export function ChapterToday({ index, isActive, onActive }: ChapterProps) {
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

      const title = el.querySelector("[data-today-title]");
      if (title) {
        tl.fromTo(
          title,
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 1.5, ease: "power2.out" }
        );
        tl.to(title, { opacity: 0, y: -20, filter: "blur(6px)", duration: 0.8 }, "+=0.6");
      }

      const desc = el.querySelector("[data-today-desc]");
      if (desc) {
        tl.fromTo(
          desc,
          { opacity: 0, y: 25, filter: "blur(8px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.8 }
        );
        tl.to(desc, { opacity: 0, y: -20, filter: "blur(6px)", duration: 0.8 }, "+=0.6");
      }

      const quote = el.querySelector("[data-today-quote]");
      if (quote) {
        tl.fromTo(
          quote,
          { opacity: 0, scale: 0.88, filter: "blur(12px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 2.2, ease: "power2.out" }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <ChapterShell id="today" index={index} onActive={onActive} bgMedia={{ url: "/media/campus%20sunset%20today.jpeg", type: "photo" }}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 70% 65% at 50% 50%, oklch(0.87 0.13 82 / 30%), transparent 68%)",
          filter: "blur(40px)",
        }}
      />

      <div ref={ref} className="relative z-10 flex h-full w-full flex-col items-center justify-center max-w-xl px-6">
        <h2
          data-today-title
          className="story-impact story-glow-gold absolute leading-none text-ink opacity-0"
          style={{ fontSize: "clamp(4rem, 15vw, 12rem)" }}
        >
          {story.today.title}
        </h2>

        <p
          data-today-desc
          className="story-hero absolute text-center text-ink opacity-0 max-w-md"
          style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.8rem)", lineHeight: 1.3 }}
        >
          {story.today.description}
        </p>

        <p
          data-today-quote
          className="story-hero story-glow-gold absolute text-center text-ink opacity-0 max-w-lg whitespace-pre-line"
          style={{ fontSize: "clamp(1.8rem, 4.2vw, 3.6rem)", lineHeight: 1.25 }}
        >
          {story.today.quote}
        </p>
      </div>
    </ChapterShell>
  );
}

/* ════════════════════════════════════════════════════════════
   16. ENDING ❤️ — Campus Sunset & Voice-over lines
   100% Scroll Scrubbed Timeline
   ════════════════════════════════════════════════════════════ */

export function ChapterEnding({ index, isActive, onActive }: ChapterProps) {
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

      story.ending.lines.forEach((line, i) => {
        const lineEl = el.querySelector(`[data-ending-line="${i}"]`);
        if (lineEl) {
          tl.fromTo(
            lineEl,
            { opacity: 0, y: 25, filter: "blur(10px)" },
            { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.5, ease: "power2.out" }
          );
          tl.to(lineEl, { opacity: 0, y: -15, filter: "blur(8px)", duration: 1.0 }, "+=0.8");
        }
      });

      const theEnd = el.querySelector("[data-the-end]");
      if (theEnd) {
        tl.fromTo(
          theEnd,
          { opacity: 0, scale: 0.8, filter: "blur(18px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 2.5, ease: "power2.out" }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <ChapterShell id="ending" index={index} onActive={onActive} bgMedia={{ url: "/media/campus%20sunset%20today.jpeg", type: "photo" }}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: "conic-gradient(from 120deg, oklch(0.30 0.12 270 / 25%), oklch(0.40 0.16 340 / 20%), oklch(0.28 0.08 240 / 25%), transparent)",
          filter: "blur(50px)",
        }}
      />

      <div ref={ref} className="relative z-10 flex h-full w-full flex-col items-center justify-center max-w-xl px-6">
        {story.ending.lines.map((line, i) => (
          <p
            key={i}
            data-ending-line={i}
            className="story-hero absolute text-center text-ink max-w-lg opacity-0 whitespace-pre-line"
            style={{ fontSize: "clamp(1.6rem, 3.8vw, 3rem)", lineHeight: 1.3 }}
          >
            {line}
          </p>
        ))}

        <div data-the-end className="absolute flex flex-col items-center opacity-0">
          <Heartbeat active={isActive}>
            <h2
              className="story-hero story-glow-rose text-ink text-center leading-none"
              style={{ fontSize: "clamp(4rem, 14vw, 11rem)", letterSpacing: "-0.04em" }}
            >
              {story.ending.theEnd}
            </h2>
          </Heartbeat>
          <p className="story-whisper mt-8 text-center text-ink-faint text-[0.52rem] tracking-[0.5em]">
            scroll down for our memories archive
          </p>
        </div>
      </div>
    </ChapterShell>
  );
}

import { CinematicGallery } from "../gallery/cinematic-gallery";

/* ════════════════════════════════════════════════════════════
   17. OUR MEMORIES — Premium 3D Spatial Gallery (53 Real Media Files)
   ════════════════════════════════════════════════════════════ */

export function MemoriesGallery() {
  return <CinematicGallery />;
}

