import type { Exhibit } from "@/data/exhibits";
import { ArtifactCard } from "./ArtifactCard";

export function AncientEgyptSection({ exhibits }: { exhibits: Exhibit[] }) {
  return (
    <section
      id="explore-ancient-egypt"
      aria-labelledby="ancient-egypt-heading"
      className="border-b border-[#23211D] bg-[#0B0B0B] text-[#F2EEE7]"
    >
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
        {/* Refined Exhibition Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#C99A45]/25 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.28em] text-[#C99A45]">
              <span className="inline-block h-px w-6 bg-[#C99A45]" />
              Featured Exhibition · Nile Galleries
            </p>
            <h2
              id="ancient-egypt-heading"
              className="mt-4 font-[family-name:var(--font-serif)] text-3xl font-medium tracking-tight text-[#F2EEE7] sm:text-4xl lg:text-[2.75rem]"
            >
              Explore Ancient Egypt
            </h2>
            <p className="mt-3 text-sm font-light leading-relaxed text-[#858585] sm:text-base">
              From Old Kingdom monumental limestone to New Kingdom royal gold — examine five landmark treasures through archival commentary, provenance timelines, and interactive 3D scans.
            </p>
          </div>

          <div className="shrink-0 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-[#858585]">
            <span className="text-[#C99A45]">
              {String(exhibits.length).padStart(2, "0")}
            </span>{" "}
            Curated Works · Rooms 02–05
          </div>
        </div>

        {/* Responsive 1 / 2 / 3 Column Card Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {exhibits.map((exhibit) => (
            <ArtifactCard key={exhibit.id} exhibit={exhibit} />
          ))}
        </div>
      </div>
    </section>
  );
}
