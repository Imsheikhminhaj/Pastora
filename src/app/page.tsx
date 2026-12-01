import Link from "next/link";
import { ArrowUpRight, Camera, Scan } from "lucide-react";
import { EXHIBITS, CATEGORIES, getExhibitsByCategory } from "@/data/exhibits";
import { AncientEgyptSection } from "@/components/AncientEgyptSection";

export default function HomePage() {
  const egyptExhibits = getExhibitsByCategory("Ancient Egypt");
  const otherCategories = CATEGORIES.filter((cat) => cat !== "Ancient Egypt");
  const otherExhibitsCount = EXHIBITS.length - egyptExhibits.length;

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#F5F0E8]">
      {/* Header */}
      <header className="border-b border-[#C9A96E]/20">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center border border-[#C9A96E]/50">
              <Scan className="h-4 w-4 text-[#C9A96E]" />
            </span>
            <span className="font-[family-name:var(--font-serif)] text-lg tracking-wide">
              Pastora
            </span>
          </Link>
          <div className="flex items-center gap-5">
            <span className="hidden font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-widest text-[#F5F0E8]/40 sm:inline">
              {String(EXHIBITS.length).padStart(2, "0")} Exhibits
            </span>
            <Link
              href="/scan"
              className="flex items-center gap-2 bg-[#C9A96E] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0A0A0A] transition hover:bg-[#D4B87A]"
            >
              <Camera className="h-3.5 w-3.5" />
              Open Camera
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="border-b border-[#C9A96E]/10">
        <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
          <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.3em] text-[#C9A96E]">
            Museum Audio &amp; Visual Guide
          </p>
          <h1 className="mt-6 max-w-3xl font-[family-name:var(--font-serif)] text-5xl font-medium leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
            Every artifact has a{" "}
            <span className="italic text-[#C9A96E]">story</span> waiting to be
            uncovered.
          </h1>
          <p className="mt-7 max-w-xl text-base font-light leading-relaxed text-[#F5F0E8]/65">
            Point your camera at any supported exhibit for instant historical
            context, narrated audio guides, close-up details, and interactive 3D
            reconstructions.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/scan"
              className="group flex items-center gap-3 bg-[#C9A96E] px-7 py-4 text-sm font-semibold uppercase tracking-wider text-[#0A0A0A] transition hover:bg-[#D4B87A]"
            >
              <Camera className="h-4 w-4" />
              Start Camera Guide
              <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href="#explore-ancient-egypt"
              className="border border-[#C9A96E]/40 px-7 py-4 text-sm font-medium uppercase tracking-wider text-[#C9A96E] transition hover:border-[#C9A96E] hover:bg-[#C9A96E]/10"
            >
              Browse Collection
            </a>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-b border-[#C9A96E]/10 bg-[#0F0E0C]">
        <div className="mx-auto grid max-w-5xl divide-y divide-[#C9A96E]/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            {
              num: "01",
              title: "Scan",
              desc: "Point at an artifact or upload a photo",
            },
            {
              num: "02",
              title: "Listen & Read",
              desc: "Curator narration, timeline & full provenance",
            },
            {
              num: "03",
              title: "Inspect in 3D",
              desc: "Rotate photogrammetry reconstructions",
            },
          ].map((item) => (
            <div key={item.num} className="px-6 py-8">
              <span className="font-[family-name:var(--font-mono)] text-xs text-[#C9A96E]/70">
                {item.num}
              </span>
              <p className="mt-2 font-[family-name:var(--font-serif)] text-lg font-medium">
                {item.title}
              </p>
              <p className="mt-1.5 text-sm font-light text-[#F5F0E8]/55">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Dedicated Ancient Egypt Exhibition */}
      <AncientEgyptSection exhibits={egyptExhibits} />

      {/* Collection */}
      <section id="collection" className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <div className="flex items-baseline justify-between border-b border-[#C9A96E]/30 pb-4">
          <h2 className="font-[family-name:var(--font-serif)] text-2xl font-medium tracking-tight sm:text-3xl">
            Supported Exhibits
          </h2>
          <span className="hidden font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-widest text-[#F5F0E8]/40 sm:inline">
            {otherCategories.length} Categories · {otherExhibitsCount} Objects
          </span>
        </div>

        <div className="mt-8 space-y-12">
          {otherCategories.map((category) => {
            const items = getExhibitsByCategory(category);
            return (
              <div key={category}>
                <h3 className="mb-1 flex items-center gap-3 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.25em] text-[#C9A96E]">
                  <span className="h-px flex-1 bg-[#C9A96E]/20" />
                  {category}
                  <span className="text-[#F5F0E8]/30">{String(items.length).padStart(2, "0")}</span>
                  <span className="h-px flex-1 bg-[#C9A96E]/20" />
                </h3>
                <ul className="divide-y divide-[#F5F0E8]/8">
                  {items.map((exhibit) => (
                    <li key={exhibit.id}>
                      <Link
                        href={`/exhibit/${exhibit.id}`}
                        className="group flex items-center justify-between gap-4 py-5 transition hover:pl-2"
                      >
                        <div className="flex items-baseline gap-5 sm:gap-8">
                          <span className="font-[family-name:var(--font-mono)] text-sm text-[#C9A96E]/60">
                            {exhibit.code}
                          </span>
                          <div>
                            <div className="flex flex-wrap items-center gap-3">
                              <span className="font-[family-name:var(--font-serif)] text-lg font-medium tracking-tight transition group-hover:text-[#C9A96E]">
                                {exhibit.title}
                              </span>
                              {(exhibit.model3dUrl || exhibit.sketchfabId) && (
                                <span className="border border-[#C9A96E]/30 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-wider text-[#C9A96E]">
                                  3D
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-sm font-light text-[#F5F0E8]/45">
                              {exhibit.era} · {exhibit.room}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#F5F0E8]/30 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C9A96E]" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#C9A96E]/10 bg-[#0F0E0C]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
          <div className="flex items-center gap-2.5">
            <Scan className="h-3.5 w-3.5 text-[#C9A96E]/60" />
            <span className="font-[family-name:var(--font-serif)] text-sm tracking-wide text-[#F5F0E8]/50">
              Pastora
            </span>
          </div>
          <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[#F5F0E8]/30">
            Smart Museum Companion
          </p>
        </div>
      </footer>
    </main>
  );
}
