import { useCallback, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { chapters, meta } from "@/lib/story-content";
import type { PaletteName } from "@/lib/story-theme";
import {
  ChapterProgress,
  CustomCursor,
  GradientBackground,
  Spotlight,
  useMousePosition,
} from "@/components/story/primitives";
import { SoundProvider } from "@/components/story/sound";
import { ActOne } from "@/components/story/chapters/act-one";
import { ActTwo } from "@/components/story/chapters/act-two";
import { ActThree } from "@/components/story/chapters/act-three";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${meta.title} — Personal Cinematic Love Story` },
      {
        name: "description",
        content: meta.tagline,
      },
      { property: "og:title", content: `${meta.title} — Personal Cinematic Love Story` },
      {
        property: "og:description",
        content: meta.tagline,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StoryPage,
});

function StoryPage() {
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  const onActive = useCallback((_id: string, index: number) => {
    if (activeRef.current !== index) {
      activeRef.current = index;
      setActive(index);
    }
  }, []);

  const palette = (chapters[active]?.palette ?? "black") as PaletteName;
  const { x, y, visible } = useMousePosition();

  return (
    <SoundProvider>
      <GradientBackground palette={palette} />
      <Spotlight mouseX={x} mouseY={y} visible={visible} />
      <CustomCursor mouseX={x} mouseY={y} visible={visible} />
      <ChapterProgress
        chapters={chapters}
        activeIndex={active}
      />
      <main className="relative">
        <h1 className="sr-only">
          {meta.title} — {meta.tagline}
        </h1>
        <ActOne activeIndex={active} onActive={onActive} />
        <ActTwo activeIndex={active} onActive={onActive} />
        <ActThree activeIndex={active} onActive={onActive} />
      </main>
    </SoundProvider>
  );
}
