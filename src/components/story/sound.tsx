import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { ambience, type Cue } from "@/lib/ambience";

type SoundApi = {
  enabled: boolean;
  toggle: () => void;
  play: (cue: Extract<Cue, "typing" | "chime" | "paper" | "heartbeat">) => void;
  startLoop: (cue: Extract<Cue, "rain" | "wind" | "piano" | "heartbeat">) => void;
  stopLoop: (cue: string) => void;
};

const SoundContext = createContext<SoundApi | null>(null);

export function SoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(true);

  // Unlock AudioContext & play BGM automatically on initial mount or gesture
  useEffect(() => {
    ambience.setEnabled(true);
    ambience.unlock();

    const unlock = () => {
      ambience.setEnabled(true);
      ambience.unlock();
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("scroll", unlock);
      window.removeEventListener("mousemove", unlock);
    };

    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("keydown", unlock, { passive: true });
    window.addEventListener("touchstart", unlock, { passive: true });
    window.addEventListener("scroll", unlock, { passive: true });
    window.addEventListener("mousemove", unlock, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("scroll", unlock);
      window.removeEventListener("mousemove", unlock);
    };
  }, []);

  useEffect(() => {
    ambience.setEnabled(enabled);
    return () => {
      if (!enabled) ambience.stopAll();
    };
  }, [enabled]);

  const api = useMemo<SoundApi>(
    () => ({
      enabled,
      toggle: () => setEnabled((v: boolean) => !v),
      play: (cue) => ambience.play(cue),
      startLoop: (cue) => ambience.startLoop(cue),
      stopLoop: (cue: string) => ambience.stopLoop(cue),
    }),
    [enabled],
  );

  return <SoundContext.Provider value={api}>{children}</SoundContext.Provider>;
}

export function useSound(): SoundApi {
  return (
    useContext(SoundContext) ?? {
      enabled: false,
      toggle: () => {},
      play: () => {},
      startLoop: () => {},
      stopLoop: () => {},
    }
  );
}

/** Starts an ambient bed while a chapter is on screen. */
export function useAmbientBed(
  active: boolean,
  cue: "rain" | "wind" | "piano" | "heartbeat" | null,
) {
  const { enabled, startLoop, stopLoop } = useSound();
  useEffect(() => {
    if (!cue) return;
    if (active && enabled) startLoop(cue);
    else stopLoop(cue);
    return () => stopLoop(cue);
  }, [active, cue, enabled, startLoop, stopLoop]);
}
