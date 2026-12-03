"use client";

import { useEffect, useState } from "react";
import type { Exhibit } from "@/data/exhibits";
import { AudioGuide } from "./AudioGuide";
import { ModelViewer } from "./ModelViewer";

type Tab = "history" | "media" | "3d";

export function ExhibitContent({ exhibit }: { exhibit: Exhibit }) {
  const has3d = Boolean(exhibit.model3dUrl || exhibit.sketchfabId);
  const [tab, setTab] = useState<Tab>("history");

  useEffect(() => {
    if (!has3d) return;
    const timeout = window.setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      if (params.get("tab") === "3d") setTab("3d");
    }, 0);
    return () => window.clearTimeout(timeout);
  }, [has3d]);

  const tabs: { id: Tab; label: string }[] = [
    { id: "history", label: "History" },
    { id: "media", label: "Audio & Media" },
    ...(has3d ? [{ id: "3d" as const, label: "3D Model" }] : []),
  ];

  return (
    <div>
      {/* Tabs */}
      <div className="flex gap-1 border-b border-[#C99A45]/15" role="tablist">
        {tabs.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className={`border-b-2 px-4 py-3 text-xs font-semibold uppercase tracking-wider transition ${
                active
                  ? "border-[#C99A45] text-[#C99A45]"
                  : "border-transparent text-[#F2EEE7]/40 hover:text-[#F2EEE7]/70"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Body */}
      <div className="pt-6">
        {tab === "history" && (
          <div className="space-y-6">
            <div className="space-y-3 text-sm font-light leading-relaxed text-[#F2EEE7]/75">
              {exhibit.history.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="border-t border-[#C99A45]/15 pt-5">
              <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-widest text-[#C99A45]/60">
                Key Timeline
              </p>
              <ul className="mt-4 space-y-3">
                {exhibit.timeline.map((item) => (
                  <li key={item.year} className="flex gap-5 text-sm">
                    <span className="w-20 shrink-0 font-[family-name:var(--font-mono)] text-xs font-medium text-[#C99A45]">
                      {item.year}
                    </span>
                    <span className="font-light text-[#F2EEE7]/65">{item.event}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {tab === "media" && (
          <div className="space-y-5">
            <AudioGuide script={exhibit.audioScript} duration={exhibit.audioDuration} />

            <div className="border border-[#C99A45]/20 bg-[#141210]">
              <div className="border-b border-[#C99A45]/10 px-4 py-2.5 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-widest text-[#C99A45]/50">
                Close-Up Details
              </div>
              <dl className="divide-y divide-[#C99A45]/10">
                {exhibit.mediaFacts.map((fact) => (
                  <div key={fact.label} className="grid grid-cols-[120px_1fr] gap-4 px-4 py-3.5 text-sm">
                    <dt className="font-medium text-[#F2EEE7]">{fact.label}</dt>
                    <dd className="font-light text-[#F2EEE7]/60">{fact.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        )}

        {tab === "3d" && (exhibit.model3dUrl || exhibit.sketchfabId) && (
          <ModelViewer
            src={exhibit.model3dUrl}
            sketchfabId={exhibit.sketchfabId}
            label={exhibit.model3dLabel ?? `${exhibit.title} 3D Reconstruction`}
          />
        )}
      </div>
    </div>
  );
}
