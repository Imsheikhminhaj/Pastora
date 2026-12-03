"use client";

import { useEffect, useState } from "react";
import { Pause, Play, Square, Volume2 } from "lucide-react";

export function AudioGuide({
  script,
  duration,
}: {
  script: string;
  duration: string;
}) {
  const [status, setStatus] = useState<"idle" | "playing" | "paused">("idle");
  const [supported] = useState(
    () => typeof window !== "undefined" && "speechSynthesis" in window,
  );

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window)
        window.speechSynthesis.cancel();
    };
  }, []);

  const togglePlay = () => {
    if (!supported) return;
    const synth = window.speechSynthesis;
    if (status === "playing") { synth.pause(); setStatus("paused"); return; }
    if (status === "paused") { synth.resume(); setStatus("playing"); return; }
    synth.cancel();
    const u = new SpeechSynthesisUtterance(script);
    u.rate = 0.96;
    u.onend = () => setStatus("idle");
    u.onerror = () => setStatus("idle");
    synth.speak(u);
    setStatus("playing");
  };

  const stop = () => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setStatus("idle");
  };

  return (
    <div className="border border-[#C99A45]/20 bg-[#141210]">
      <div className="flex items-center justify-between gap-3 px-4 py-3.5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={togglePlay}
            disabled={!supported}
            aria-label={status === "playing" ? "Pause audio guide" : "Play audio guide"}
            className="flex h-10 w-10 items-center justify-center bg-[#C99A45] text-[#0B0B0B] transition hover:bg-[#D8AD5C] disabled:opacity-40"
          >
            {status === "playing" ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>

          {status !== "idle" && (
            <button
              type="button"
              onClick={stop}
              aria-label="Stop audio guide"
              className="flex h-10 w-10 items-center justify-center border border-[#C99A45]/30 text-[#F2EEE7]/70 transition hover:border-[#C99A45]"
            >
              <Square className="h-3.5 w-3.5" />
            </button>
          )}

          <div>
            <p className="flex items-center gap-1.5 text-sm font-medium text-[#F2EEE7]">
              <Volume2 className="h-3.5 w-3.5 text-[#C99A45]" />
              Curator Audio Guide
            </p>
            <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#F2EEE7]/40">
              {supported
                ? status === "playing"
                  ? "Playing narration…"
                  : status === "paused"
                    ? "Paused"
                    : `Est. ${duration} · Voice narration`
                : "Audio transcript below"}
            </p>
          </div>
        </div>
      </div>

      <p className="border-t border-[#C99A45]/10 px-4 py-3.5 text-sm font-light leading-relaxed text-[#F2EEE7]/65">
        &ldquo;{script}&rdquo;
      </p>
    </div>
  );
}
