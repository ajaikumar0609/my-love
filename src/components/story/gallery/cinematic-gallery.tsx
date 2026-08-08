import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  mediaManifest,
  totalMediaCount,
  photoCount,
  videoCount,
  type MediaManifestItem,
} from "@/lib/media-manifest";
import { useSound } from "../sound";

const ROMANTIC_QUOTES = [
  "somewhere between laughter and silence.",
  "we didn't know we'd remember this.",
  "just another ordinary day.",
  "the days became memories.",
  "a quiet moment frozen in time.",
  "still feeling the warmth of this day.",
  "in your eyes, I found my home.",
];

function LazyGalleryVideo({ src, className }: { src: string; className?: string }) {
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
      { rootMargin: "150px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full bg-neutral-950">
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        preload="metadata"
        className={cn("w-full h-full object-cover opacity-90 transition-opacity duration-500 group-hover:opacity-100", className)}
      />
    </div>
  );
}

export function CinematicGallery() {
  const [filter, setFilter] = useState<"all" | "photo" | "video">("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeStackId, setActiveStackId] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const { play } = useSound();

  // Scroll-driven light transformation
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const bgGrad = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    [
      "radial-gradient(ellipse 90% 70% at 50% 20%, oklch(0.18 0.08 340 / 60%), #040307)",
      "radial-gradient(ellipse 90% 70% at 50% 35%, oklch(0.22 0.10 355 / 55%), #050308)",
      "radial-gradient(ellipse 90% 70% at 50% 50%, oklch(0.18 0.09 280 / 50%), #030308)",
      "radial-gradient(ellipse 90% 70% at 50% 65%, oklch(0.24 0.12 55 / 45%), #080402)",
      "radial-gradient(ellipse 90% 70% at 50% 80%, oklch(0.26 0.14 85 / 50%), #0b0703)",
      "radial-gradient(ellipse 90% 70% at 50% 95%, oklch(0.14 0.08 265 / 75%), #020205)",
    ]
  );

  // Desktop Mouse Light Spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 100, damping: 22 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 100, damping: 22 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  // Filtered manifest
  const rawItems = useMemo(() => {
    return mediaManifest.filter((m) => {
      if (filter === "photo") return m.type === "photo";
      if (filter === "video") return m.type === "video";
      return true;
    });
  }, [filter]);

  // Group items into dynamic romantic layout blocks
  const layoutBlocks = useMemo(() => {
    const blocks: {
      type: "hero" | "pair" | "stack" | "single";
      items: MediaManifestItem[];
      quote?: string;
    }[] = [];

    let quoteIdx = 0;
    let i = 0;

    while (i < rawItems.length) {
      const item = rawItems[i]!;

      // Add romantic quote interstitial every ~8 items
      const quote = i > 2 && i % 7 === 0 && quoteIdx < ROMANTIC_QUOTES.length ? ROMANTIC_QUOTES[quoteIdx++] : undefined;

      // 1. Featured Named Files get standalone HERO blocks
      if (item.isNamed || item.filename === "first video call.jpeg") {
        blocks.push({ type: "hero", items: [item], quote });
        i++;
        continue;
      }

      // 2. Photo Stack block (every 10th photo item)
      if (filter === "all" && item.type === "photo" && i % 9 === 4 && i + 2 < rawItems.length) {
        blocks.push({
          type: "stack",
          items: [item, rawItems[i + 1]!, rawItems[i + 2]!],
          quote,
        });
        i += 3;
        continue;
      }

      // 3. Dual Vertical Split Pair block (if two vertical items exist in sequence)
      if (i + 1 < rawItems.length && rawItems[i + 1]?.orientation === "portrait" && item.orientation === "portrait") {
        blocks.push({
          type: "pair",
          items: [item, rawItems[i + 1]!],
          quote,
        });
        i += 2;
        continue;
      }

      // 4. Single Media Block
      blocks.push({ type: "single", items: [item], quote });
      i++;
    }

    return blocks;
  }, [rawItems, filter]);

  // Lightbox selection
  const selectedItem = selectedIndex !== null ? rawItems[selectedIndex] : null;

  // Keyboard navigation
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev !== null ? (prev + 1) % rawItems.length : 0));
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) => (prev !== null ? (prev - 1 + rawItems.length) % rawItems.length : 0));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedIndex, rawItems.length]);

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      style={{ background: bgGrad }}
      className="relative w-full min-h-screen text-white overflow-hidden selection:bg-rose-500 selection:text-white"
    >
      {/* Subtle Film Noise Texture */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-10 opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Desktop Mouse Spotlight */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed z-15 w-[450px] h-[450px] rounded-full opacity-35 mix-blend-screen hidden md:block"
        style={{
          x: smoothMouseX,
          y: smoothMouseY,
          translateX: "-50%",
          translateY: "-50%",
          background: "radial-gradient(circle, oklch(0.88 0.16 350 / 30%), transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* 1. ROMANTIC GALLERY HEADER */}
      <section className="relative z-20 min-h-[85vh] flex flex-col items-center justify-center px-6 text-center pt-24 pb-12">
        <div className="flex flex-col items-center gap-5 max-w-2xl">
          <span className="story-whisper text-[0.52rem] tracking-[0.45em] text-rose-300/80 uppercase">
            Personal Cinematic Archive
          </span>

          <h2 className="story-hero story-glow-rose text-ink text-[clamp(3.5rem,11vw,9rem)] leading-none tracking-tight">
            OUR MEMORIES
          </h2>

          <p className="font-serif italic text-white/80 text-[clamp(1.2rem,2.8vw,2.2rem)] font-light leading-snug max-w-lg mt-2">
            "Some memories don't need a date.<br />
            They just need a place to live."
          </p>

          <p className="font-sans text-amber-200/90 text-xs tracking-[0.25em] uppercase mt-2">
            {totalMediaCount} MOMENTS. AND COUNTING.
          </p>

          {/* Minimal Floating Filter Pills */}
          <div className="flex items-center gap-2 mt-8 rounded-full border border-white/15 bg-white/5 p-1.5 backdrop-blur-2xl shadow-xl">
            {[
              { id: "all", label: `ALL (${totalMediaCount})` },
              { id: "photo", label: `PHOTOS (${photoCount})` },
              { id: "video", label: `VIDEOS (${videoCount})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  play("typing");
                  setFilter(tab.id as "all" | "photo" | "video");
                }}
                className={cn(
                  "rounded-full px-5 py-2 text-[0.65rem] font-sans tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer",
                  filter === tab.id
                    ? "bg-white text-black font-semibold shadow-[0_0_20px_rgba(255,255,255,0.4)]"
                    : "text-white/60 hover:text-white hover:bg-white/10"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. ADVANCED ROMANTIC MOBILE-FIRST SPATIAL GALLERY CANVAS */}
      <section className="relative z-20 w-full max-w-4xl mx-auto px-4 sm:px-8 pb-32 flex flex-col gap-16 sm:gap-24">
        {layoutBlocks.map((block, blockIdx) => {
          return (
            <div key={blockIdx} className="w-full flex flex-col items-center">
              {/* Interstitial Poetic Quote */}
              {block.quote && (
                <div className="my-12 text-center max-w-md px-4">
                  <p className="font-serif italic text-rose-200/70 text-lg sm:text-xl font-light tracking-wide">
                    "{block.quote}"
                  </p>
                  <div className="w-12 h-[1px] bg-white/20 mx-auto mt-4" />
                </div>
              )}

              {/* BLOCK TYPE 1: HERO MOMENTS */}
              {block.type === "hero" && (
                <div className="w-full flex flex-col items-center">
                  {block.items.map((item) => {
                    const idxInManifest = rawItems.findIndex((m) => m.id === item.id);
                    const isVideoCall = item.filename === "first video call.jpeg";

                    return (
                      <div
                        key={item.id}
                        onClick={() => setSelectedIndex(idxInManifest !== -1 ? idxInManifest : 0)}
                        onMouseEnter={() => setHoveredId(item.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        className={cn(
                          "group relative w-full cursor-pointer rounded-[2rem] overflow-hidden border border-white/15 bg-neutral-950 shadow-[0_25px_80px_-15px_rgba(0,0,0,0.9)] transition-all duration-500 hover:scale-[1.02]",
                          isVideoCall ? "max-w-[350px] sm:max-w-[420px] aspect-[9/16]" : "max-w-full aspect-[4/3] sm:aspect-[16/10]"
                        )}
                      >
                        {item.type === "video" ? (
                          <LazyGalleryVideo src={item.url} />
                        ) : (
                          <img
                            src={item.url}
                            alt={item.title ?? "Featured romantic memory"}
                            loading="lazy"
                            decoding="async"
                            className={cn(
                              "w-full h-full transition-transform duration-700 ease-out group-hover:scale-105",
                              isVideoCall ? "object-contain bg-black" : "object-cover"
                            )}
                          />
                        )}

                        {/* Soft Gradient Rim & Editorial Label */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none" />
                        {item.isNamed && item.title && (
                          <div className="absolute bottom-5 left-6 right-6 flex flex-col text-left">
                            <span className="story-whisper text-[0.45rem] tracking-[0.35em] text-amber-300 uppercase">
                              FEATURED MEMORY
                            </span>
                            <h3 className="font-serif text-white text-xl sm:text-2xl font-light tracking-wide mt-1">
                              {item.title}
                            </h3>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* BLOCK TYPE 2: DUAL VERTICAL SPLIT PAIR */}
              {block.type === "pair" && (
                <div className="w-full grid grid-cols-2 gap-4 sm:gap-8 items-center">
                  {block.items.map((item, pIdx) => {
                    const idxInManifest = rawItems.findIndex((m) => m.id === item.id);
                    const isOffset = pIdx === 1;

                    return (
                      <div
                        key={item.id}
                        onClick={() => setSelectedIndex(idxInManifest !== -1 ? idxInManifest : 0)}
                        className={cn(
                          "group relative w-full aspect-[9/16] cursor-pointer rounded-[1.8rem] overflow-hidden border border-white/12 bg-neutral-900 shadow-2xl transition-all duration-500 hover:scale-[1.04] hover:z-20",
                          isOffset ? "mt-8 sm:mt-14 rotate-1 sm:rotate-2" : "-rotate-1 sm:-rotate-2"
                        )}
                      >
                        {item.type === "video" ? (
                          <LazyGalleryVideo src={item.url} />
                        ) : (
                          <img
                            src={item.url}
                            alt="Memory"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* BLOCK TYPE 3: INTERACTIVE PHOTO STACK */}
              {block.type === "stack" && (
                <div
                  onMouseEnter={() => setActiveStackId(`stack-${blockIdx}`)}
                  onMouseLeave={() => setActiveStackId(null)}
                  onClick={() => setActiveStackId(activeStackId === `stack-${blockIdx}` ? null : `stack-${blockIdx}`)}
                  className="relative w-[280px] sm:w-[340px] h-[380px] sm:h-[440px] cursor-pointer my-4"
                  style={{ perspective: "1000px" }}
                >
                  {block.items.map((stk, sIdx) => {
                    const stackRot = (sIdx - 1) * 7;
                    const isStackActive = activeStackId === `stack-${blockIdx}`;
                    const activeShiftX = isStackActive ? (sIdx - 1) * 95 : 0;
                    const activeShiftZ = isStackActive ? (2 - sIdx) * 50 : sIdx * -18;

                    return (
                      <motion.div
                        key={stk.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          const idxInManifest = rawItems.findIndex((m) => m.id === stk.id);
                          if (idxInManifest !== -1) setSelectedIndex(idxInManifest);
                        }}
                        animate={{
                          x: activeShiftX,
                          rotateZ: isStackActive ? (sIdx - 1) * 4 : stackRot,
                          scale: isStackActive ? 1.05 : 1,
                        }}
                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                        className="absolute inset-0 rounded-[2rem] overflow-hidden border border-white/15 bg-neutral-900 shadow-2xl"
                        style={{ transformStyle: "preserve-3d", transform: `translateZ(${activeShiftZ}px)` }}
                      >
                        <img
                          src={stk.url}
                          alt="Memory photo stack"
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                      </motion.div>
                    );
                  })}
                  <span className="story-whisper absolute -bottom-8 left-1/2 -translate-x-1/2 text-[0.45rem] tracking-[0.3em] text-white/40 uppercase whitespace-nowrap">
                    Photo Stack (Tap to Fan)
                  </span>
                </div>
              )}

              {/* BLOCK TYPE 4: SINGLE MEDIA REEL */}
              {block.type === "single" && (
                <div className="w-full max-w-[360px] sm:max-w-[420px] flex justify-center">
                  {block.items.map((item) => {
                    const idxInManifest = rawItems.findIndex((m) => m.id === item.id);
                    const isLandscape = item.orientation === "landscape";

                    return (
                      <div
                        key={item.id}
                        onClick={() => setSelectedIndex(idxInManifest !== -1 ? idxInManifest : 0)}
                        className={cn(
                          "group relative w-full cursor-pointer rounded-[1.8rem] overflow-hidden border border-white/12 bg-neutral-900 shadow-2xl transition-all duration-500 hover:scale-[1.03]",
                          isLandscape ? "aspect-[16/10]" : "aspect-[9/16]"
                        )}
                      >
                        {item.type === "video" ? (
                          <LazyGalleryVideo src={item.url} />
                        ) : (
                          <img
                            src={item.url}
                            alt="Memory"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* 3. SPECIAL ROMANTIC FINAL MEMORY */}
      <section className="relative z-20 py-36 px-6 flex flex-col items-center text-center bg-gradient-to-b from-transparent via-rose-950/20 to-black">
        <div className="max-w-xl flex flex-col items-center gap-6">
          <div className="w-24 h-[1px] bg-amber-400/40 mb-4" />

          <p className="font-serif italic text-white/75 text-xl sm:text-2xl font-light">
            Every picture has a memory.
          </p>

          <p className="font-serif italic text-white/85 text-xl sm:text-2xl font-light">
            Every video has a heartbeat.
          </p>

          <p className="font-sans text-white/50 text-xs tracking-[0.3em] uppercase mt-2">
            And somehow...
          </p>

          <h2 className="story-hero story-glow-rose text-ink text-[clamp(2.8rem,8vw,6.5rem)] leading-tight mt-2">
            Every memory has you. ❤️
          </h2>
        </div>
      </section>

      {/* 4. FULLSCREEN LIGHTBOX MODAL */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#030305]/96 backdrop-blur-2xl p-4 sm:p-8">
          {/* Close Button */}
          <button
            onClick={() => setSelectedIndex(null)}
            className="absolute top-6 right-6 z-50 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white text-xl flex items-center justify-center cursor-pointer transition-colors border border-white/20"
            aria-label="Close Lightbox"
          >
            ✕
          </button>

          {/* Navigation Controls */}
          <button
            onClick={() =>
              setSelectedIndex((prev) => (prev !== null ? (prev - 1 + rawItems.length) % rawItems.length : 0))
            }
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white text-2xl flex items-center justify-center cursor-pointer transition-colors border border-white/20"
            aria-label="Previous Media"
          >
            ‹
          </button>

          <button
            onClick={() =>
              setSelectedIndex((prev) => (prev !== null ? (prev + 1) % rawItems.length : 0))
            }
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white text-2xl flex items-center justify-center cursor-pointer transition-colors border border-white/20"
            aria-label="Next Media"
          >
            ›
          </button>

          {/* Main Lightbox View */}
          <div className="relative max-w-5xl max-h-[85vh] flex flex-col items-center justify-center">
            {selectedItem.type === "video" ? (
              <video
                src={selectedItem.url}
                controls
                autoPlay
                loop
                playsInline
                className="max-w-full max-h-[75vh] rounded-2xl shadow-2xl border border-white/15 object-contain"
              />
            ) : (
              <img
                src={selectedItem.url}
                alt={selectedItem.title ?? "Memory"}
                className="max-w-full max-h-[75vh] rounded-2xl shadow-2xl border border-white/15 object-contain"
              />
            )}

            {/* Editorial Counter */}
            <div className="mt-4 flex items-center gap-4 text-center">
              <span className="font-sans text-xs tracking-[0.25em] text-white/50 uppercase">
                {String((selectedIndex ?? 0) + 1).padStart(2, "0")} / {String(rawItems.length).padStart(2, "0")}
              </span>
              {selectedItem.isNamed && selectedItem.title && (
                <span className="font-serif italic text-amber-300 text-sm">
                  • {selectedItem.title}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
