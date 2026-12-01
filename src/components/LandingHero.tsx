import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Box, Camera, Headphones, Scan } from "lucide-react";

type LandingHeroProps = {
  totalExhibits: number;
  totalWings: number;
  models3dCount: number;
};

export function LandingHero({
  totalExhibits,
  totalWings,
  models3dCount,
}: LandingHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#23211D] bg-[#0B0B0B]">
      {/* Subtle atmospheric classical marble sculpture backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/hero.jpeg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-20 grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-[#0B0B0B]/92 to-[#0B0B0B]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-[#0B0B0B]/80" />
      </div>

      <div className="relative mx-auto grid max-w-5xl items-center gap-12 px-6 py-16 sm:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:py-28">
        {/* Left: Editorial Headline & Actions */}
        <div>
          <p className="inline-flex items-center gap-2.5 border border-[#C99A45]/35 bg-[#C99A45]/10 px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.26em] text-[#C99A45]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C99A45]" />
            Smart Museum Audio &amp; 3D Companion
          </p>

          <h1 className="mt-7 font-[family-name:var(--font-serif)] text-4xl font-medium leading-[1.08] tracking-tight text-[#F2EEE7] sm:text-6xl">
            Every artifact has a{" "}
            <span className="italic text-[#C99A45]">story</span> waiting to be
            uncovered.
          </h1>

          <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-[#F2EEE7]/70 sm:text-lg">
            Point your smartphone camera at supported gallery treasures for
            instant visual recognition, curator-narrated audio, provenance
            timelines, and interactive 3D reconstructions.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/scan"
              className="group inline-flex items-center gap-3 bg-[#C99A45] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0B] transition hover:bg-[#D8AD5C]"
            >
              <Camera className="h-4 w-4" />
              Start Camera Guide
              <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <a
              href="#explore-ancient-egypt"
              className="inline-flex items-center gap-2 border border-[#C99A45]/40 bg-[#0B0B0B]/60 px-6 py-4 text-xs font-medium uppercase tracking-[0.16em] text-[#C99A45] backdrop-blur-sm transition hover:border-[#C99A45] hover:bg-[#C99A45]/10"
            >
              Explore Exhibitions
            </a>
          </div>

          {/* Key Museum Metrics */}
          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-[#23211D] pt-7">
            {[
              { value: String(totalExhibits), label: "Curated Artifacts" },
              { value: String(models3dCount), label: "Real 3D Models" },
              { value: String(totalWings).padStart(2, "0"), label: "World Wings" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="font-[family-name:var(--font-serif)] text-2xl font-medium text-[#F2EEE7] sm:text-3xl">
                  {stat.value}
                </dt>
                <dd className="mt-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.16em] text-[#858585]">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: Interactive Live Scanner Preview Card */}
        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="overflow-hidden border border-[#C99A45]/35 bg-[#111111] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]">
            {/* Simulated Viewfinder Header */}
            <div className="flex items-center justify-between border-b border-[#23211D] px-4 py-3">
              <span className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-[#C99A45]">
                <Scan className="h-3.5 w-3.5" />
                Live Recognition Preview
              </span>
              <span className="border border-[#C99A45]/40 bg-[#C99A45]/10 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-[#C99A45]">
                96% MATCH
              </span>
            </div>

            {/* Artifact Frame with Reticle Brackets */}
            <Link
              href="/exhibit/tutankhamun-mask"
              className="group relative block aspect-[4/5] w-full overflow-hidden bg-[#080808]"
            >
              <Image
                src="/images/egypt/tutankhamun-mask.jpg"
                alt="Mask of Tutankhamun scanned in Pastora"
                fill
                priority
                sizes="(max-width: 1023px) 384px, 340px"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-black/30" />

              {/* Gold viewfinder brackets */}
              <div className="pointer-events-none absolute inset-6">
                <span className="absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-[#C99A45]" />
                <span className="absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-[#C99A45]" />
                <span className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[#C99A45]" />
                <span className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-[#C99A45]" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[#C99A45]">
                  Room 03 · New Kingdom · c. 1323 BCE
                </p>
                <p className="mt-1.5 font-[family-name:var(--font-serif)] text-2xl font-medium text-[#F2EEE7]">
                  Mask of Tutankhamun
                </p>
              </div>
            </Link>

            {/* Quick Capability Pills */}
            <div className="grid grid-cols-2 divide-x divide-[#23211D] border-t border-[#23211D]">
              <Link
                href="/exhibit/tutankhamun-mask"
                className="flex items-center justify-center gap-2 px-4 py-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.16em] text-[#F2EEE7]/80 transition hover:bg-[#C99A45]/10 hover:text-[#C99A45]"
              >
                <Headphones className="h-3.5 w-3.5 text-[#C99A45]" />
                Audio · 0:24
              </Link>
              <Link
                href="/exhibit/tutankhamun-mask?tab=3d"
                className="flex items-center justify-center gap-2 px-4 py-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.16em] text-[#C99A45] transition hover:bg-[#C99A45] hover:text-[#0B0B0B]"
              >
                <Box className="h-3.5 w-3.5" />
                Inspect in 3D
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
