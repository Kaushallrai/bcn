"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { BirdCallProfile } from "@/data/birdBookData";
import { cn } from "@/lib/utils";

interface BirdCallPlayerProps {
  birdSlug: string;
  birdName: string;
  callProfile: BirdCallProfile;
  tone?: "light" | "dark";
  className?: string;
}

const WAVE_BARS: Record<BirdCallProfile["pattern"], number[]> = {
  whistle: [
    18, 28, 42, 60, 78, 92, 96, 80, 58, 40, 32, 48, 68, 86, 98, 88,
    70, 50, 36, 26, 40, 58, 76, 88, 72, 54, 38, 28, 22, 18,
  ],
  trill: [
    30, 78, 26, 86, 36, 94, 32, 88, 38, 96, 30, 84, 42, 92, 34, 86,
    40, 94, 32, 82, 44, 88, 36, 78, 40, 70, 34, 58, 30, 44,
  ],
  bugle: [
    20, 34, 50, 68, 84, 94, 96, 86, 70, 52, 38, 32, 46, 64, 82, 96,
    92, 80, 66, 52, 40, 30, 26, 36, 48, 56, 44, 34, 24, 18,
  ],
  chatter: [
    56, 28, 82, 24, 74, 44, 92, 30, 68, 38, 88, 32, 64, 46, 84, 28,
    76, 40, 90, 34, 66, 44, 78, 30, 60, 38, 70, 28, 48, 22,
  ],
  boom: [
    78, 96, 88, 62, 36, 22, 20, 28, 74, 94, 84, 58, 32, 20, 22, 32,
    80, 96, 82, 54, 30, 20, 24, 68, 88, 72, 46, 28, 22, 18,
  ],
  melody: [
    26, 44, 62, 76, 60, 74, 90, 96, 78, 56, 44, 62, 80, 94, 82, 64,
    48, 58, 76, 88, 72, 54, 42, 56, 70, 62, 46, 36, 28, 22,
  ],
};

export function BirdCallPlayer({
  birdSlug,
  birdName,
  callProfile,
  tone = "light",
  className,
}: BirdCallPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  const cleanupResources = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
  }, []);

  const stopPlayback = useCallback(() => {
    cleanupResources();
    setIsPlaying(false);
    setProgress(0);
  }, [cleanupResources]);

  useEffect(() => {
    return () => {
      cleanupResources();
    };
  }, [birdSlug, cleanupResources]);

  const scheduleAvianPhrase = (ctx: AudioContext, profile: BirdCallProfile) => {
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.14, ctx.currentTime);
    masterGain.connect(ctx.destination);

    const now = ctx.currentTime;
    const f0 = profile.baseFreqHz;
    const duration = profile.durationSec;
    const noteCount =
      profile.pattern === "trill"
        ? 12
        : profile.pattern === "chatter"
          ? 8
          : profile.pattern === "melody"
            ? 6
            : 4;
    const step = (duration - 0.35) / noteCount;

    for (let i = 0; i < noteCount; i++) {
      const start = now + 0.08 + i * step;
      const noteLen = Math.min(step * 0.72, 0.55);

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type =
        profile.pattern === "boom"
          ? "triangle"
          : profile.pattern === "chatter"
            ? "sawtooth"
            : "sine";

      let startFreq = f0;
      let endFreq = f0;

      if (profile.pattern === "whistle") {
        startFreq = f0 * (0.92 + (i % 2) * 0.08);
        endFreq = f0 * (1.18 + (i % 2) * 0.06);
      } else if (profile.pattern === "trill") {
        startFreq = f0 * (i % 2 === 0 ? 1.0 : 1.12);
        endFreq = f0 * (i % 2 === 0 ? 1.15 : 0.96);
      } else if (profile.pattern === "bugle") {
        startFreq = f0 * (0.85 + i * 0.08);
        endFreq = f0 * (1.05 + i * 0.06);
      } else if (profile.pattern === "melody") {
        const intervals = [1, 1.18, 1.33, 1.12, 1.25, 0.96];
        startFreq = f0 * intervals[i % intervals.length];
        endFreq = startFreq * 1.08;
      } else if (profile.pattern === "boom") {
        startFreq = f0 * 1.04;
        endFreq = f0 * 0.78;
      } else {
        startFreq = f0 * (0.95 + (i % 3) * 0.09);
        endFreq = startFreq * 0.9;
      }

      osc.frequency.setValueAtTime(startFreq, start);
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(80, endFreq),
        start + noteLen
      );

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(Math.min(4800, f0 * 2.6), start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.9, start + noteLen * 0.22);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + noteLen);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);

      osc.start(start);
      osc.stop(start + noteLen + 0.03);
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopPlayback();
      return;
    }

    try {
      const AudioContextCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioContextCtor();
      audioCtxRef.current = ctx;

      scheduleAvianPhrase(ctx, callProfile);
      setIsPlaying(true);
      startTimeRef.current = performance.now();

      const totalMs = callProfile.durationSec * 1000;
      const tick = (now: number) => {
        const elapsed = now - startTimeRef.current;
        const pct = Math.min(1, elapsed / totalMs);
        setProgress(pct);
        if (pct < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          stopPlayback();
        }
      };
      rafRef.current = requestAnimationFrame(tick);
    } catch {
      stopPlayback();
    }
  };

  const bars = WAVE_BARS[callProfile.pattern] ?? WAVE_BARS.whistle;
  const isDark = tone === "dark";

  return (
    <div
      className={cn("flex items-center gap-3 min-w-0", className)}
      aria-label={`Field call audio for ${birdName}`}
    >
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? `Stop ${birdName} call` : `Play ${birdName} call`}
        aria-pressed={isPlaying}
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200",
          isDark
            ? isPlaying
              ? "border-ochre-light bg-ochre-light text-canopy"
              : "border-parchment/30 bg-transparent text-paper hover:border-ochre-light hover:text-ochre-light"
            : isPlaying
              ? "border-canopy bg-canopy text-paper"
              : "border-ink/25 bg-transparent text-ink hover:border-ochre hover:text-ochre"
        )}
      >
        {isPlaying ? (
          <Pause className="h-3 w-3" aria-hidden="true" />
        ) : (
          <Play className="h-3 w-3 translate-x-[0.5px]" aria-hidden="true" />
        )}
      </button>

      <div className="flex items-center gap-3">
        <div
          aria-hidden="true"
          className="flex h-5 items-center gap-[3px]"
        >
          {bars.map((heightPct, idx) => {
            const barThreshold = (idx + 1) / bars.length;
            const isPassed = isPlaying && progress >= barThreshold - 0.04;
            return (
              <span
                key={idx}
                className={cn(
                  "w-[2px] rounded-full transition-colors duration-100",
                  isPassed
                    ? isDark
                      ? "bg-ochre-light"
                      : "bg-ochre"
                    : isDark
                      ? isPlaying
                        ? "bg-parchment/45"
                        : "bg-parchment/25"
                      : isPlaying
                        ? "bg-ink/35"
                        : "bg-ink/22"
                )}
                style={{ height: `${heightPct}%` }}
              />
            );
          })}
        </div>
        <span
          className={cn(
            "font-mono text-[9.5px] tabular-nums",
            isDark ? "text-parchment/65" : "text-mist"
          )}
        >
          {isPlaying
            ? `${(progress * callProfile.durationSec).toFixed(1)}s`
            : `${callProfile.durationSec.toFixed(1)}s`}
        </span>
      </div>
    </div>
  );
}
