import type { Exhibit } from "@/data/exhibits";
import { ArtifactCard } from "./ArtifactCard";

export type ExhibitionMeta = {
  id: string;
  eyebrow: string;
  heading: string;
  subtitle: string;
  roomSummary: string;
};

export function ExhibitionSection({
  meta,
  exhibits,
}: {
  meta: ExhibitionMeta;
  exhibits: Exhibit[];
}) {
  if (exhibits.length === 0) return null;

  const headingId = `${meta.id}-heading`;

  return (
    <section
      id={meta.id}
      aria-labelledby={headingId}
      className="scroll-mt-4 border-b border-[#23211D] bg-[#0B0B0B] text-[#F2EEE7]"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        {/* Refined Exhibition Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#C99A45]/25 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs tracking-wide text-[#C99A45]">
              <span className="inline-block h-px w-6 bg-[#C99A45]" />
              {meta.eyebrow}
            </p>
            <h2
              id={headingId}
              className="mt-3 font-[family-name:var(--font-serif)] text-3xl font-normal tracking-tight text-[#F2EEE7] sm:text-4xl lg:text-[2.75rem]"
            >
              {meta.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A8A398] sm:text-base">
              {meta.subtitle}
            </p>
          </div>

          <div className="shrink-0 text-sm text-[#A8A398]">
            <span className="font-medium text-[#C99A45]">
              {String(exhibits.length).padStart(2, "0")}
            </span>{" "}
            {exhibits.length === 1 ? "Curated Work" : "Curated Works"} ·{" "}
            {meta.roomSummary}
          </div>
        </div>

        {/* Responsive 1 / 2 / 3 Column Card Grid */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:gap-5">
          {exhibits.map((exhibit) => (
            <ArtifactCard key={exhibit.id} exhibit={exhibit} />
          ))}
        </div>
      </div>
    </section>
  );
}
