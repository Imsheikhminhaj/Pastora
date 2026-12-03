"use client";

import { createElement, useEffect, useState } from "react";
import { Box } from "lucide-react";

type ViewerProps = {
  src?: string;
  sketchfabId?: string;
  label: string;
};

export function ModelViewer({ src, sketchfabId, label }: ViewerProps) {
  const isSketchfab = !!sketchfabId;
  const [ready, setReady] = useState(
    () =>
      isSketchfab ||
      (typeof window !== "undefined" &&
        typeof customElements !== "undefined" &&
        !!customElements.get("model-viewer")),
  );
  const iframeUrl = sketchfabId
    ? `https://sketchfab.com/models/${sketchfabId}/embed?autostart=1&ui_theme=dark&ui_infos=0&ui_watermark_link=0&ui_watermark=0`
    : null;

  useEffect(() => {
    if (isSketchfab) return;
    if (typeof window === "undefined") return;
    if (customElements.get("model-viewer")) return;

    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-model-viewer="true"]',
    );
    if (existing) {
      existing.addEventListener("load", () => setReady(true), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.type = "module";
    script.src =
      "https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js";
    script.dataset.modelViewer = "true";
    script.onload = () => setReady(true);
    document.head.appendChild(script);
  }, [isSketchfab]);

  return (
    <div className="border border-[#C99A45]/20 bg-[#141210]">
      <div className="relative h-[380px] w-full bg-[#0F0E0C]">
        {ready ? (
          isSketchfab && iframeUrl ? (
            <iframe
              title={label}
              src={iframeUrl}
              allow="autoplay; fullscreen; xr-spatial-tracking"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : src ? (
            createElement("model-viewer", {
              src,
              alt: label,
              "camera-controls": true,
              "auto-rotate": true,
              ar: true,
              "shadow-intensity": "1",
              style: { width: "100%", height: "100%" },
            })
          ) : null
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-xs text-[#F2EEE7]/40">
            <Box className="h-5 w-5 text-[#C99A45]/50" />
            <span>Loading interactive 3D viewer…</span>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between border-t border-[#C99A45]/10 px-4 py-2.5 text-[11px]">
        <span className="text-[#F2EEE7]/50">{label}</span>
        <span className="font-[family-name:var(--font-mono)] text-[#C99A45]/50">
          Drag to orbit · Pinch to zoom
        </span>
      </div>
    </div>
  );
}
