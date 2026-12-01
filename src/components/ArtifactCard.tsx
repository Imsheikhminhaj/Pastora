import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Box } from "lucide-react";
import type { Exhibit } from "@/data/exhibits";

function splitPair(value: string): [string, string] {
  const parts = value.split(" · ");
  return [parts[0] ?? value, parts.slice(1).join(" · ")];
}

export function ArtifactCard({ exhibit }: { exhibit: Exhibit }) {
  const [period, date] = splitPair(exhibit.era);
  const [roomNumber, galleryName] = splitPair(exhibit.room);
  const has3d = Boolean(exhibit.sketchfabId || exhibit.model3dUrl);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden border border-[#23211D] bg-[#0B0B0B] transition-all duration-500 hover:-translate-y-1 hover:border-[#C99A45]/60 hover:shadow-[0_18px_45px_-20px_rgba(201,154,69,0.28)]">
      {/* Image frame (4:5 museum portrait ratio) */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#121212]">
        {exhibit.imageUrl ? (
          <Image
            src={exhibit.imageUrl}
            alt={exhibit.imageAlt ?? exhibit.title}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#141414] font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-[#858585]">
            No Archival Photo
          </div>
        )}

        {/* Subtle gallery vignette */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/10 to-black/30" />

        {/* Catalog number */}
        <span className="pointer-events-none absolute left-4 top-4 border border-white/10 bg-[#0B0B0B]/75 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.2em] text-[#F2EEE7]/80 backdrop-blur-sm">
          {exhibit.code}
        </span>

        {/* Direct 3D Viewer badge when supported */}
        {has3d && (
          <Link
            href={`/exhibit/${exhibit.id}?tab=3d`}
            aria-label={`Explore ${exhibit.title} in 3D`}
            className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 border border-[#C99A45]/55 bg-[#0B0B0B]/85 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.14em] text-[#C99A45] backdrop-blur-md transition-colors duration-300 hover:border-[#C99A45] hover:bg-[#C99A45] hover:text-[#0B0B0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A45]"
          >
            <Box className="h-3 w-3" />
            Explore in 3D
          </Link>
        )}
      </div>

      {/* Artifact metadata */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.16em]">
            <span className="text-[#C99A45]">{period}</span>
            {date && <span className="text-[#858585]">{date}</span>}
          </div>

          <h3 className="mt-3 font-[family-name:var(--font-serif)] text-2xl font-medium leading-snug tracking-tight text-[#F2EEE7] transition-colors duration-300 group-hover:text-[#C99A45]">
            <Link
              href={`/exhibit/${exhibit.id}`}
              className="after:absolute after:inset-0 focus:outline-none"
            >
              {exhibit.title}
            </Link>
          </h3>

          <p className="mt-2.5 line-clamp-2 text-sm font-light leading-relaxed text-[#858585]">
            {exhibit.summary}
          </p>
        </div>

        {/* Location & Explore footer */}
        <div className="mt-6 flex items-end justify-between gap-4 border-t border-[#23211D] pt-4">
          <div className="min-w-0">
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.14em] text-[#F2EEE7]/85">
              {roomNumber}
            </p>
            {galleryName && (
              <p className="mt-0.5 truncate text-xs font-light text-[#858585]">
                {galleryName}
              </p>
            )}
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[#C99A45] transition-transform duration-300 group-hover:translate-x-0.5">
            Explore
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
