"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { BirdCallProfile } from "@/data/birdBookData";

interface BirdCallPlayerProps {
  birdSlug: string;
  birdName: string;
  callProfile: BirdCallProfile;
}

export function BirdCallPlayer({
  birdSlug,
  birdName,
  callProfile,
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

  return (
    <div
      className="flex items-center gap-2.5 pt-2"
      aria-label={`Bird call audio for ${birdName}`}
    >
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? `Pause ${birdName} call` : `Play ${birdName} call`}
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#1A2835]/35 text-[#1A2835] transition-colors hover:border-[#1A2835] hover:bg-[#1A2835] hover:text-white"
      >
        {isPlaying ? (
          <Pause className="h-2.5 w-2.5" aria-hidden="true" />
        ) : (
          <Play className="h-2.5 w-2.5 translate-x-[0.5px]" aria-hidden="true" />
        )}
      </button>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2 font-mono text-[8px] uppercase tracking-[0.14em] text-[#45515C]">
          <span>{isPlaying ? "Playing Call" : "Bird Call"}</span>
          <span className="tabular-nums">
            {isPlaying
              ? `${(progress * callProfile.durationSec).toFixed(1)}s`
              : `${callProfile.durationSec.toFixed(1)}s`}
          </span>
        </div>
        <div className="mt-1 h-[1.5px] w-full bg-[#1A2835]/15 overflow-hidden">
          <div
            className="h-full bg-[#1A2835] transition-[width] duration-75"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
