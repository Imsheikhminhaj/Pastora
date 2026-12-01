"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Camera, Loader2, Upload, X, Scan } from "lucide-react";
import { EXHIBITS, getExhibitById, type Exhibit } from "@/data/exhibits";
import { ExhibitContent } from "@/components/ExhibitContent";
import { identifyWithFreeLocalAI } from "@/lib/localVision";

type IdentifyResponse = {
  mode?: "demo" | "live" | "fallback" | "local";
  model?: string;
  exhibitId?: string | null;
  confidence?: number;
  reason?: string;
  error?: string;
};

export default function ScanPage() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [cameraState, setCameraState] = useState<"starting" | "ready" | "unavailable">("starting");
  const [scanning, setScanning] = useState(false);
  const [useFreeOnly, setUseFreeOnly] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>("Point camera at an exhibit");
  const [activeExhibit, setActiveExhibit] = useState<Exhibit | null>(null);
  const [matchMeta, setMatchMeta] = useState<{ mode?: string; confidence?: number; reason?: string }>({});

  useEffect(() => {
    let stream: MediaStream | null = null;
    let cancelled = false;

    async function startCamera() {
      if (!navigator.mediaDevices?.getUserMedia) {
        setCameraState("unavailable");
        setStatusMessage("Camera unavailable — upload a photo or pick an exhibit below.");
        return;
      }
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" } },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        if (videoRef.current) videoRef.current.srcObject = stream;
        setCameraState("ready");
      } catch {
        setCameraState("unavailable");
        setStatusMessage("Camera permission denied — upload a photo or pick an exhibit.");
      }
    }

    startCamera();
    return () => {
      cancelled = true;
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const identifyImage = useCallback(
    async (imageBase64: string) => {
      setScanning(true);
      setStatusMessage(useFreeOnly ? "Running Free On-Device AI…" : "Identifying exhibit…");
      try {
        let result: IdentifyResponse | null = null;

        if (!useFreeOnly) {
          try {
            const res = await fetch("/api/identify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ imageBase64 }),
            });
            if (res.ok) {
              result = (await res.json()) as IdentifyResponse;
            }
          } catch {
            result = { mode: "fallback" };
          }
        }

        // Seamless automatic fallback (or explicit Free AI mode) using MobileNet on-device
        if (useFreeOnly || !result || result.mode === "fallback" || result.error) {
          const localMatch = await identifyWithFreeLocalAI(imageBase64, setStatusMessage);
          result = {
            mode: "local",
            exhibitId: localMatch.exhibitId,
            confidence: localMatch.confidence,
            reason: localMatch.reason,
          };
        }

        const found = result.exhibitId ? getExhibitById(result.exhibitId) : undefined;
        if (found) {
          setActiveExhibit(found);
          setMatchMeta({
            mode: result.mode,
            confidence: result.confidence,
            reason: result.reason,
          });
          setStatusMessage(`Matched ${found.title}`);
        } else {
          setStatusMessage(
            result.reason ?? "No supported exhibit detected. Try again or pick below.",
          );
        }
      } catch {
        setStatusMessage("Unable to analyze image. Try again or pick an exhibit below.");
      } finally {
        setScanning(false);
      }
    },
    [useFreeOnly],
  );

  const handleCapture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || cameraState !== "ready") return;

    const w = Math.min(video.videoWidth || 720, 960);
    const h = Math.round((w * (video.videoHeight || 540)) / (video.videoWidth || 720));
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, w, h);
    void identifyImage(canvas.toDataURL("image/jpeg", 0.75));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") void identifyImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-[#0A0A0A] text-[#F5F0E8]">
      <canvas ref={canvasRef} className="hidden" />

      {/* Live Video */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className={`absolute inset-0 h-full w-full object-cover ${
          cameraState === "ready" ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Top Bar */}
      <header className="relative z-10 flex items-center justify-between border-b border-[#C9A96E]/20 bg-[#0A0A0A]/80 px-5 py-3.5 backdrop-blur-xl">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-wider text-[#F5F0E8]/80 hover:text-[#C9A96E]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Guide</span>
        </Link>

        <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-widest">
          <span className={`inline-block h-1.5 w-1.5 rounded-full ${cameraState === "ready" ? "bg-[#C9A96E] animate-pulse" : "bg-[#F5F0E8]/30"}`} />
          <span className="text-[#F5F0E8]/60">
            {cameraState === "ready" ? "Live" : cameraState === "starting" ? "Starting…" : "Picker"}
          </span>
        </div>

        <label className="flex cursor-pointer items-center gap-2 border border-[#C9A96E]/30 px-3.5 py-2 text-xs font-medium text-[#C9A96E] transition hover:border-[#C9A96E] hover:bg-[#C9A96E]/10">
          <Upload className="h-3.5 w-3.5" />
          Photo
          <input type="file" accept="image/*" capture="environment" onChange={handleFileUpload} className="hidden" />
        </label>
      </header>

      {/* Viewfinder */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6">
        <div className="relative h-64 w-64 sm:h-72 sm:w-72">
          {/* Warm glow behind corners */}
          <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(201,169,110,0.08),transparent_70%)]" />
          {/* Corner brackets */}
          <span className="absolute left-0 top-0 h-8 w-8 border-l-[2px] border-t-[2px] border-[#C9A96E]/80" />
          <span className="absolute right-0 top-0 h-8 w-8 border-r-[2px] border-t-[2px] border-[#C9A96E]/80" />
          <span className="absolute bottom-0 left-0 h-8 w-8 border-b-[2px] border-l-[2px] border-[#C9A96E]/80" />
          <span className="absolute bottom-0 right-0 h-8 w-8 border-b-[2px] border-r-[2px] border-[#C9A96E]/80" />
          {/* Crosshair */}
          <span className="absolute left-1/2 top-1/2 h-5 w-px -translate-x-1/2 -translate-y-1/2 bg-[#C9A96E]/40" />
          <span className="absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 -translate-y-1/2 bg-[#C9A96E]/40" />
        </div>
        <p className="mt-5 max-w-xs bg-[#0A0A0A]/80 px-4 py-2 text-center font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#F5F0E8]/80 backdrop-blur-sm">
          {statusMessage}
        </p>
      </div>

      {/* Bottom Controls */}
      <div className="relative z-10 border-t border-[#C9A96E]/20 bg-[#0A0A0A]/90 px-5 pb-6 pt-5 backdrop-blur-xl">
        <div className="mx-auto max-w-xl">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleCapture}
              disabled={cameraState !== "ready" || scanning}
              className="flex items-center gap-3 bg-[#C9A96E] px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#0A0A0A] transition hover:bg-[#D4B87A] disabled:opacity-40"
            >
              {scanning ? <Loader2 className="h-4 w-4 animate-spin" /> : <Scan className="h-4 w-4" />}
              {scanning ? "Identifying…" : "Identify Exhibit"}
            </button>
            <button
              type="button"
              onClick={() => setUseFreeOnly((prev) => !prev)}
              aria-pressed={useFreeOnly}
              className={`border px-4 py-3.5 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider transition ${
                useFreeOnly
                  ? "border-[#C9A96E] bg-[#C9A96E]/15 text-[#C9A96E]"
                  : "border-[#C9A96E]/25 text-[#F5F0E8]/60 hover:border-[#C9A96E]/60 hover:text-[#F5F0E8]"
              }`}
            >
              {useFreeOnly ? "Free AI: On" : "Auto AI"}
            </button>
          </div>

          <div className="mt-5">
            <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[#F5F0E8]/35">
              Or select exhibit directly
            </p>
            <div className="mt-2.5 flex gap-2 overflow-x-auto pb-1">
              {EXHIBITS.map((exhibit) => (
                <button
                  key={exhibit.id}
                  type="button"
                  onClick={() => {
                    setActiveExhibit(exhibit);
                    setMatchMeta({ mode: "manual", reason: "Selected from gallery list" });
                  }}
                  className="shrink-0 border border-[#C9A96E]/20 bg-[#C9A96E]/5 px-3.5 py-2.5 text-left text-xs transition hover:border-[#C9A96E]/60 hover:bg-[#C9A96E]/10"
                >
                  <span className="mr-2 font-[family-name:var(--font-mono)] text-[#C9A96E]/50">
                    {exhibit.code}
                  </span>
                  <span className="font-medium">{exhibit.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Exhibit Sheet */}
      {activeExhibit && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeExhibit.title}
          className="fixed inset-x-0 bottom-0 z-30 max-h-[85dvh] overflow-y-auto border-t-2 border-[#C9A96E]/40 bg-[#0F0E0C] text-[#F5F0E8] shadow-[0_-20px_60px_rgba(0,0,0,.7)]"
        >
          <div className="mx-auto max-w-2xl px-5 py-6">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#C9A96E]/15 pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#F5F0E8]/40">
                  <span>{activeExhibit.code} · {activeExhibit.room}</span>
                  {matchMeta.confidence ? (
                    <span className="border border-[#C9A96E]/30 px-2 py-0.5 text-[10px] text-[#C9A96E]">
                      {matchMeta.mode === "demo"
                        ? "DEMO"
                        : matchMeta.mode === "local"
                          ? `FREE AI · ${Math.round(matchMeta.confidence * 100)}%`
                          : `${Math.round(matchMeta.confidence * 100)}%`}
                    </span>
                  ) : null}
                </div>
                <h2 className="mt-2 font-[family-name:var(--font-serif)] text-2xl font-medium tracking-tight sm:text-3xl">
                  {activeExhibit.title}
                </h2>
                <p className="mt-1 text-sm font-light text-[#F5F0E8]/50">{activeExhibit.era}</p>
                {matchMeta.reason && (
                  <p className="mt-2 text-xs text-[#C9A96E]/70">{matchMeta.reason}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setActiveExhibit(null)}
                aria-label="Close exhibit sheet"
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#C9A96E]/25 text-[#F5F0E8]/60 transition hover:border-[#C9A96E] hover:text-[#C9A96E]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5">
              <ExhibitContent exhibit={activeExhibit} />
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-[#C9A96E]/15 pt-5">
              <button
                type="button"
                onClick={() => setActiveExhibit(null)}
                className="text-xs font-medium uppercase tracking-wider text-[#F5F0E8]/40 transition hover:text-[#C9A96E]"
              >
                ← Scan Another
              </button>
              <Link
                href={`/exhibit/${activeExhibit.id}`}
                className="flex items-center gap-2 bg-[#C9A96E] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0A0A0A] transition hover:bg-[#D4B87A]"
              >
                Full Page
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
