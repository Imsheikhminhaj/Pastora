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

      <section className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
        <div className="border-b border-[#C99A45]/25 pb-8">
          <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.28em] text-[#C99A45]">
            Chronological Archive · 2500 BCE – 1969 CE
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-serif)] text-4xl font-medium tracking-tight sm:text-5xl">
            Historical Timeline
          </h1>
          <p className="mt-3 text-sm font-light leading-relaxed text-[#858585] sm:text-base">
            All {chronological.length} exhibits ordered chronologically from Indus Valley and Old Kingdom stone to Apollo 11 spaceflight.
          </p>
        </div>

        <ol className="relative mt-10 space-y-6 border-l border-[#23211D] pl-6 sm:pl-8">
          {chronological.map((exhibit) => (
            <li key={exhibit.id} className="relative">
              <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border border-[#C99A45] bg-[#0B0B0B] sm:-left-[37px]" />
              <Link
                href={`/exhibit/${exhibit.id}`}
                className="group block border border-[#23211D] bg-[#111111] p-5 transition hover:border-[#C99A45]/55"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[#C99A45]">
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
                <h2 className="mt-2 font-[family-name:var(--font-serif)] text-xl font-medium text-[#F2EEE7] transition group-hover:text-[#C99A45]">
                  {exhibit.title}
                </h2>
                <p className="mt-1 text-xs text-[#858585]">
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
