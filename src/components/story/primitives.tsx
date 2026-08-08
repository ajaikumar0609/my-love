import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { motion, useMotionValue, useSpring, type MotionValue } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { paletteClass, pacing, timing, type PaletteName } from "@/lib/story-theme";
import { useSound } from "./sound";

/* ------------------------------------------------------------------ */
/* gsap                                                                */
/* ------------------------------------------------------------------ */

let registered = false;
export function useGsap() {
  if (typeof window !== "undefined" && !registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
}

/** Scroll-reveals every [data-reveal] child inside `ref`, scrubbed strictly to scroll. */
export function useReveal(
  ref: React.RefObject<HTMLElement | null>,
  opts: { stagger?: number; y?: number } = {},
) {
  useGsap();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = el.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!targets.length) return;
    const trigger = el.closest("section") ?? el;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0, y: opts.y ?? 34, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          stagger: opts.stagger ?? 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger,
            start: "top 60%",
            end: "center 30%",
            scrub: true,
          },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [ref, opts.stagger, opts.y]);
}

/* ------------------------------------------------------------------ */
/* Touch & Motion checks                                               */
/* ------------------------------------------------------------------ */

function isTouchDevice(): boolean {
  if (typeof window === "undefined") return false;
  return "ontouchstart" in window || navigator.maxTouchPoints > 0;
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function LazyBackgroundVideo({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            videoRef.current?.play().catch(() => {});
          } else {
            videoRef.current?.pause();
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full">
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        preload="metadata"
        className="w-full h-full object-cover grayscale contrast-125 filter blur-[1.5px] scale-105"
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Chapter shell — GSAP Pinned Scene Architecture                      */
/* ------------------------------------------------------------------ */

export function ChapterShell({
  id,
  index,
  children,
  className,
  onActive,
  bgMedia,
}: {
  id: string;
  index: number;
  children: ReactNode;
  className?: string;
  onActive?: (id: string, index: number) => void;
  bgMedia?: { url: string; type: "photo" | "video" };
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const weight = pacing[id] ?? 2;

  useGsap();

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    // Pin the content viewport while the user scrubs through the section's scroll height
    const st = ScrollTrigger.create({
      trigger: section,
      pin: content,
      start: "top top",
      end: "bottom bottom",
      pinSpacing: false,
      onToggle: (self) => {
        if (self.isActive && onActive) onActive(id, index);
      },
    });

    return () => st.kill();
  }, [id, index, onActive]);

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-label={id}
      style={{ height: `${weight * 100}vh` }}
      className="relative w-full overflow-hidden"
    >
      <div
        ref={contentRef}
        className={cn(
          "flex h-[100vh] w-full flex-col items-center justify-center overflow-hidden px-6 text-center",
          className,
        )}
        style={{ willChange: "transform" }}
      >
        {/* Black & White Memory Background */}
        {bgMedia && (
          <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-25">
            {bgMedia.type === "video" ? (
              <LazyBackgroundVideo src={bgMedia.url} />
            ) : (
              <img
                src={bgMedia.url}
                alt=""
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover grayscale contrast-125 filter blur-[1.5px] scale-105"
              />
            )}
            <div className="absolute inset-0 bg-black/60" />
          </div>
        )}

        {/* Vignette — theatrical framing */}
        <div aria-hidden className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_82%_72%_at_50%_50%,transparent_38%,oklch(0_0_0/60%)_100%)]" />
        {children}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Backgrounds                                                         */
/* ------------------------------------------------------------------ */

export function GradientBackground({ palette }: { palette: PaletteName }) {
  const names = useMemo(() => Object.keys(paletteClass) as PaletteName[], []);
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-20 overflow-hidden"
      style={{ contain: "strict", willChange: "transform" }}
    >
      {names.map((name: PaletteName) => (
        <div
          key={name}
          className={cn(
            "story-mesh transition-opacity duration-[2000ms] ease-in-out",
            paletteClass[name],
          )}
          style={{ opacity: palette === name ? 1 : 0 }}
        />
      ))}
      <div className="story-aurora" />
      <div className="absolute inset-0" style={{ background: "oklch(0 0 0 / 12%)" }} />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.032] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "180px 180px",
        }}
      />
    </div>
  );
}

export function useMousePosition() {
  const x = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 });
  const y = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 });
  const visibleRef = useRef(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isTouchDevice()) return;

    const onMove = (e: globalThis.PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  return { x, y, visible };
}

export function Spotlight({ mouseX, mouseY, visible }: { mouseX: MotionValue<number>, mouseY: MotionValue<number>, visible: boolean }) {
  if (isTouchDevice() || prefersReducedMotion()) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed -z-10 h-[52rem] w-[52rem] rounded-full"
      style={{
        x: mouseX,
        y: mouseY,
        translateX: "-50%",
        translateY: "-50%",
        opacity: visible ? 0.45 : 0,
        background:
          "radial-gradient(circle, color-mix(in oklab, var(--glow) 22%, transparent) 0%, transparent 60%)",
        filter: "blur(40px)",
        mixBlendMode: "screen",
        transition: "opacity 0.8s ease",
      }}
    />
  );
}

export function CustomCursor({ mouseX, mouseY, visible }: { mouseX: MotionValue<number>, mouseY: MotionValue<number>, visible: boolean }) {
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (isTouchDevice() || prefersReducedMotion()) return;
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setHovering(!!target.closest("button, a, [role='button']"));
    };
    window.addEventListener("mouseover", onMouseOver);
    return () => window.removeEventListener("mouseover", onMouseOver);
  }, []);

  if (isTouchDevice() || prefersReducedMotion()) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[99] rounded-full mix-blend-screen"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: visible ? 0.35 : 0,
          width: hovering ? "56px" : "40px",
          height: hovering ? "56px" : "40px",
          background: "radial-gradient(circle, var(--glow) 0%, transparent 70%)",
          filter: "blur(12px)",
          transition: "all 0.4s ease",
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[100] rounded-full"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: visible ? 0.9 : 0,
          width: hovering ? "8px" : "5px",
          height: hovering ? "8px" : "5px",
          background: "var(--ink)",
          transition: "all 0.2s ease",
        }}
      />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Heartbeat component                                                 */
/* ------------------------------------------------------------------ */

export function Heartbeat({
  children,
  className,
  active = true,
}: {
  children: ReactNode;
  className?: string;
  active?: boolean;
}) {
  return (
    <span className={cn("inline-block", active && "animate-heartbeat", className)}>{children}</span>
  );
}

/* ------------------------------------------------------------------ */
/* Interaction primitives                                             */
/* ------------------------------------------------------------------ */

export function MagneticButton({
  children,
  onClick,
  className,
  strength = 0.35,
}: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useSpring(useMotionValue(0), timing.spring);
  const y = useSpring(useMotionValue(0), timing.spring);
  const { play } = useSound();

  const onMove = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      x.set((e.clientX - (r.left + r.width / 2)) * strength);
      y.set((e.clientY - (r.top + r.height / 2)) * strength);
    },
    [strength, x, y],
  );

  return (
    <motion.button
      ref={ref}
      style={{ x, y }}
      onPointerMove={onMove}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileTap={{ scale: 0.94 }}
      onClick={() => {
        play("heartbeat");
        onClick?.();
      }}
      className={cn(
        "story-glass rounded-full px-9 py-3.5 text-sm tracking-[0.3em] uppercase text-ink transition-shadow duration-500 hover:story-card-glow",
        className,
      )}
    >
      {children}
    </motion.button>
  );
}

/* ------------------------------------------------------------------ */
/* Particles / weather                                                */
/* ------------------------------------------------------------------ */

type ParticleMode = "float" | "burst" | "stars";

export function ParticleField({
  mode = "float",
  count = 70,
  className,
  trigger = 0,
}: {
  mode?: ParticleMode;
  count?: number;
  className?: string;
  trigger?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const actualCount = useMemo(() => {
    if (typeof window === "undefined") return count;
    return window.innerWidth < 768 ? Math.min(count, Math.floor(count * 0.4)) : count;
  }, [count]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (prefersReducedMotion()) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    type P = { x: number; y: number; vx: number; vy: number; r: number; a: number; life: number };
    const make = (): P => {
      if (mode === "burst") {
        const angle = Math.random() * Math.PI * 2;
        const speed = 4.0 + Math.random() * 12.0;
        return {
          x: w / 2,
          y: h / 2,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.5 + Math.random() * 3.5,
          a: 1,
          life: 1,
        };
      }
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.16,
        vy: -0.08 - Math.random() * 0.18,
        r: mode === "stars" ? 0.6 + Math.random() * 1.4 : 1 + Math.random() * 2.2,
        a: 0.25 + Math.random() * 0.5,
        life: 1,
      };
    };

    let parts = Array.from({ length: actualCount }, make);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.x += p.vx;
        p.y += p.vy;
        if (mode === "burst") {
          p.vy += 0.015;
          p.vx *= 0.93;
          p.vy *= 0.93;
          p.life -= 0.0025;
          p.a = Math.max(0, p.life);
        } else {
          if (p.y < -10) p.y = h + 10;
          if (p.x < -10) p.x = w + 10;
          if (p.x > w + 10) p.x = -10;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 226, 232, ${p.a})`;
        ctx.fill();
      }
      if (mode === "burst") parts = parts.filter((p) => p.life > 0);
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [mode, actualCount, trigger]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
    />
  );
}

export function RainEffect({
  drops = 90,
  letters = [],
  className,
}: {
  drops?: number;
  letters?: string[];
  className?: string;
}) {
  const [items, setItems] = useState<
    { left: number; delay: number; duration: number; height: number; opacity: number; letter: string | null }[]
  >([]);

  const actualDrops = useMemo(() => {
    if (typeof window === "undefined") return drops;
    return window.innerWidth < 768 ? Math.min(drops, 40) : drops;
  }, [drops]);

  useEffect(() => {
    setItems(
      Array.from({ length: actualDrops }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 3.2,
        duration: 1.6 + Math.random() * 2.4,
        height: 40 + Math.random() * 90,
        opacity: 0.1 + Math.random() * 0.3,
        letter: letters.length ? (letters[i % letters.length] ?? null) : null,
      })),
    );
  }, [actualDrops]);

  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {items.map((d, i) => (
        <span
          key={i}
          className="absolute top-0 block"
          style={
            {
              left: `${d.left}%`,
              width: d.letter ? "auto" : `${0.8 + (i % 3) * 0.5}px`,
              height: d.letter ? "auto" : d.height,
              opacity: d.opacity * 0.8,
              background: d.letter ? "transparent" : `linear-gradient(to bottom, transparent, oklch(0.72 0.08 220 / 60%), transparent)`,
              animation: `story-rain ${d.duration}s linear ${d.delay}s infinite`,
              color: "oklch(0.65 0.06 220 / 55%)",
              fontSize: "0.65rem",
              fontFamily: "var(--font-sans)",
              letterSpacing: "0.05em",
            } as CSSProperties
          }
        >
          {d.letter}
        </span>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Navigation Chrome                                                   */
/* ------------------------------------------------------------------ */

export function ChapterProgress({
  chapters,
  activeIndex,
}: {
  chapters: readonly { id: string; label: string }[];
  activeIndex: number;
}) {
  const progressBarRef = useRef<HTMLDivElement>(null);

  useGsap();
  useEffect(() => {
    const bar = progressBarRef.current;
    if (!bar) return;

    const st = ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        bar.style.transform = `scaleY(${self.progress})`;
      },
    });

    return () => st.kill();
  }, []);

  return (
    <>
      <div aria-hidden className="pointer-events-none fixed top-0 left-0 z-40 h-[100vh] w-[1px] bg-white/5">
        <div
          ref={progressBarRef}
          className="w-[1px] origin-top"
          style={{
            height: "100%",
            transform: "scaleY(0)",
            background: "linear-gradient(to bottom, transparent, var(--glow), transparent)",
            transition: "none",
          }}
        />
      </div>
      <nav
        aria-label="Chapters"
        className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-center gap-[10px] md:flex"
      >
        {chapters.map((c, i) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            aria-label={c.label}
            aria-current={i === activeIndex ? "true" : undefined}
            className="group relative flex h-4 w-4 items-center justify-center"
          >
            <span
              className="block rounded-full transition-all duration-500 ease-out"
              style={{
                width: i === activeIndex ? "5px" : "3px",
                height: i === activeIndex ? "5px" : "3px",
                background: i === activeIndex ? "var(--ink)" : "var(--ink-faint)",
                boxShadow: i === activeIndex ? "0 0 10px 3px var(--glow)" : "none",
                transform: i === activeIndex ? "scale(1)" : "scale(0.8)",
              }}
            />
            <span className="pointer-events-none absolute right-7 whitespace-nowrap font-sans text-[0.5rem] tracking-[0.3em] uppercase text-ink-faint opacity-0 transition-opacity duration-400 group-hover:opacity-70">
              {c.label}
            </span>
          </a>
        ))}
      </nav>
    </>
  );
}

export function SoundToggle() {
  const { enabled, toggle } = useSound();
  return (
    <button
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? "Turn ambience off" : "Turn ambience on"}
      className="fixed bottom-7 right-7 z-50 flex items-center justify-center rounded-full cursor-pointer"
      style={{
        width: "44px",
        height: "44px",
        background: "oklch(1 0 0 / 5%)",
        border: "1px solid oklch(1 0 0 / 10%)",
        backdropFilter: "blur(12px)",
        opacity: 0.45,
        transition: "opacity 0.4s ease, transform 0.2s ease",
      }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.45"; }}
    >
      <span className="flex items-end gap-[3px]" aria-hidden>
        {[0.45, 0.9, 0.65, 1].map((s, i) => (
          <span
            key={i}
            className="w-[2px] rounded-full bg-ink-soft inline-block"
            style={{
              height: enabled ? `${14 * s}px` : "3px",
              transition: "height 0.3s ease",
            }}
          />
        ))}
      </span>
    </button>
  );
}
