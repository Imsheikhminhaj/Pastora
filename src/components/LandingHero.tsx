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
      {/* Mask of Tutankhamun full-bleed museum backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/egypt/tutankhamun-mask.jpg"
          alt="Golden funerary Mask of Tutankhamun"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_18%] opacity-45 sm:opacity-50 lg:object-[78%_20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-[#0B0B0B]/88 to-[#0B0B0B]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-[#0B0B0B]/75" />
      </div>

      <div className="relative mx-auto grid max-w-5xl items-end gap-12 px-6 py-16 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
        {/* Left: Editorial Headline & Actions */}
        <div>
          <p className="inline-flex items-center gap-2.5 border border-[#C99A45]/40 bg-[#0B0B0B]/70 px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.26em] text-[#C99A45] backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C99A45]" />
            Smart Museum Audio &amp; 3D Companion
          </p>

          <h1 className="mt-7 font-[family-name:var(--font-serif)] text-4xl font-medium leading-[1.08] tracking-tight text-[#F2EEE7] sm:text-6xl">
            Every artifact has a{" "}
            <span className="italic text-[#C99A45]">story</span> waiting to be
            uncovered.
          </h1>

          <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-[#F2EEE7]/75 sm:text-lg">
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
              className="inline-flex items-center gap-2 border border-[#C99A45]/45 bg-[#0B0B0B]/70 px-6 py-4 text-xs font-medium uppercase tracking-[0.16em] text-[#C99A45] backdrop-blur-sm transition hover:border-[#C99A45] hover:bg-[#C99A45]/10"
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

        {/* Right: Floating Reticle Overlay letting background shine through */}
        <div className="hidden flex-col items-end justify-end lg:flex">
          <div className="w-full max-w-xs border border-[#C99A45]/40 bg-[#0B0B0B]/80 backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-[#23211D] px-4 py-2.5">
              <span className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[#C99A45]">
                <Scan className="h-3.5 w-3.5" />
                Featured Artifact
              </span>
              <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#858585]">
                Room 03
              </span>
            </div>

            <Link
              href="/exhibit/tutankhamun-mask"
              className="group block px-4 py-3.5 transition hover:bg-[#C99A45]/5"
            >
              <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.16em] text-[#C99A45]">
                New Kingdom · c. 1323 BCE
              </p>
              <p className="mt-1 flex items-center justify-between font-[family-name:var(--font-serif)] text-xl font-medium text-[#F2EEE7] group-hover:text-[#C99A45]">
                Mask of Tutankhamun
                <ArrowUpRight className="h-4 w-4 text-[#C99A45] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </p>
            </Link>

            <div className="grid grid-cols-2 divide-x divide-[#23211D] border-t border-[#23211D]">
              <Link
                href="/exhibit/tutankhamun-mask"
                className="flex items-center justify-center gap-2 px-3 py-2.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-[#F2EEE7]/80 transition hover:bg-[#C99A45]/10 hover:text-[#C99A45]"
              >
                <Headphones className="h-3.5 w-3.5 text-[#C99A45]" />
                Audio · 0:24
              </Link>
              <Link
                href="/exhibit/tutankhamun-mask?tab=3d"
                className="flex items-center justify-center gap-2 px-3 py-2.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-[#C99A45] transition hover:bg-[#C99A45] hover:text-[#0B0B0B]"
              >
                <Box className="h-3.5 w-3.5" />
                3D Model
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
