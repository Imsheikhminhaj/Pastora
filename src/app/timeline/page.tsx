import Link from "next/link";
import { ArrowUpRight, Box } from "lucide-react";
import { EXHIBITS } from "@/data/exhibits";
import { Navbar } from "@/components/Navbar";

function parseYear(era: string): number {
  const bce = era.match(/(\d+)\s*BCE/i);
  if (bce) return -Number(bce[1]);
  const ce = era.match(/(\d{3,4})/);
  if (ce) return Number(ce[1]);
  const centuryBce = era.match(/(\d+)(?:st|nd|rd|th)\s+century\s+BCE/i);
  if (centuryBce) return -(Number(centuryBce[1]) * 100);
  const centuryCe = era.match(/(\d+)(?:st|nd|rd|th)\s+century/i);
  if (centuryCe) return Number(centuryCe[1]) * 100;
  return 0;
}

export default function TimelinePage() {
  const chronological = [...EXHIBITS].sort(
    (a, b) => parseYear(a.era) - parseYear(b.era),
  );

  return (
    <main className="min-h-screen bg-[#0B0B0B] text-[#F2EEE7]">
      <Navbar />

      <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="border-b border-[#23211D] pb-7">
          <p className="text-xs tracking-wide text-[#C99A45]">
            Chronological Archive · 2500 BCE – 1969 CE
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl font-normal tracking-tight sm:text-5xl">
            Historical Timeline
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#A8A398] sm:text-base">
            All {chronological.length} exhibits ordered chronologically from Indus Valley and Old Kingdom stone to Apollo 11 spaceflight.
          </p>
        </div>

        <ol className="mt-7 divide-y divide-[#23211D] border-y border-[#23211D]">
          {chronological.map((exhibit) => (
            <li key={exhibit.id}>
              <Link
                href={`/exhibit/${exhibit.id}`}
                className="group grid gap-2 py-4 transition-colors hover:bg-[#0F0E0C]/65 sm:grid-cols-[150px_1fr_auto] sm:items-center sm:gap-5 sm:px-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-[#C99A45]">
                    {exhibit.era}
                  </span>
                  <div className="flex items-center gap-2">
                    {(exhibit.sketchfabId || exhibit.model3dUrl) && (
                      <span className="inline-flex items-center gap-1 border border-[#C99A45]/40 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] uppercase text-[#C99A45]">
                        <Box className="h-3 w-3" />
                        3D
                      </span>
                    )}
                    <ArrowUpRight className="h-4 w-4 text-[#858585] transition group-hover:text-[#C99A45]" />
                  </div>
                </div>
                <h2 className="font-[family-name:var(--font-serif)] text-xl font-medium text-[#F2EEE7] transition group-hover:text-[#C99A45]">
                  {exhibit.title}
                </h2>
                <p className="text-xs text-[#858585]">
                  {exhibit.category} · {exhibit.origin} · {exhibit.room}
                </p>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
