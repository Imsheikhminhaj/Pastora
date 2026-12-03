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
    <article className="group relative flex h-full flex-col overflow-hidden bg-[#111111] transition-colors duration-300 hover:bg-[#191712]">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#121212]">
        {exhibit.imageUrl ? (
          <Image
            src={exhibit.imageUrl}
            alt={exhibit.imageAlt ?? exhibit.title}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#121212] text-sm text-[#858585]">
            Image unavailable
          </div>
        )}

        <span className="pointer-events-none absolute left-3 top-3 bg-[#0B0B0B]/90 px-2.5 py-1 text-[11px] tabular-nums text-[#B5AEA1]">
          {exhibit.code}
        </span>

        {has3d && (
          <Link
            href={`/exhibit/${exhibit.id}?tab=3d`}
            aria-label={`Explore ${exhibit.title} in 3D`}
            className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 bg-[#0B0B0B]/90 px-2.5 py-1 text-[10px] font-medium text-[#C99A45] transition-colors hover:bg-[#C99A45] hover:text-[#0B0B0B]"
          >
            <Box className="h-3 w-3" />
            3D view
          </Link>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between px-4 pb-4 pt-4 sm:px-5 sm:pb-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs">
            <span className="text-[#C99A45]">{period}</span>
            {date && <span className="text-[#858585]">{date}</span>}
          </div>

          <h3 className="mt-2.5 font-[family-name:var(--font-serif)] text-xl font-medium leading-snug text-[#F2EEE7] transition-colors duration-300 group-hover:text-[#C99A45] sm:text-2xl">
            <Link
              href={`/exhibit/${exhibit.id}`}
              className="after:absolute after:inset-0 focus:outline-none"
            >
              {exhibit.title}
            </Link>
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#A8A398]">
            {exhibit.summary}
          </p>
        </div>

        <div className="mt-5 flex items-end justify-between gap-4 border-t border-[#23211D] pt-3.5">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#B5AEA1]">{roomNumber}</p>
            {galleryName && (
              <p className="mt-0.5 truncate text-xs text-[#858585]">
                {galleryName}
              </p>
            )}
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 text-sm text-[#C99A45] transition-transform duration-300 group-hover:translate-x-0.5">
            Explore
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
