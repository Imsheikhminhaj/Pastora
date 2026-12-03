import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Camera } from "lucide-react";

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
    <section className="border-b border-[#23211D] bg-[#0B0B0B]">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[1fr_0.82fr] lg:items-center lg:gap-16 lg:px-10 lg:py-16">
        <div className="py-2">
          <p className="flex items-center gap-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-[#C99A45] sm:text-[11px]">
            <span className="h-px w-7 bg-[#C99A45]" />
            A companion for curious visitors
          </p>

          <h1 className="mt-6 max-w-2xl font-[family-name:var(--font-serif)] text-[2.8rem] font-normal leading-[1.06] tracking-[-0.035em] text-[#F2EEE7] sm:text-6xl lg:text-[4.5rem]">
            There is more to every <span className="italic text-[#C99A45]">object.</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-7 text-[#A8A398] sm:text-lg sm:leading-8">
            Take your time with the stories, details and histories held in the
            museum&apos;s collection.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href="/scan"
              className="group inline-flex items-center gap-3 bg-[#C99A45] px-5 py-3.5 text-sm font-medium text-[#0B0B0B] transition-colors hover:bg-[#D8AD5C]"
            >
              <Camera className="h-4 w-4" />
              Use the camera guide
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href="#collection"
              className="text-sm text-[#B5AEA1] underline decoration-[#858585] underline-offset-4 transition-colors hover:text-[#C99A45]"
            >
              Browse the collection
            </a>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 border-t border-[#23211D] pt-5">
            {[
              { value: String(totalExhibits), label: "Objects" },
              { value: String(totalWings).padStart(2, "0"), label: "Collections" },
              { value: String(models3dCount), label: "3D models" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="font-[family-name:var(--font-serif)] text-2xl text-[#F2EEE7] sm:text-3xl">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-xs text-[#858585]">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Link
          href="/exhibit/tutankhamun-mask"
          className="group relative block overflow-hidden bg-[#23211D]"
          aria-label="Discover the Mask of Tutankhamun"
        >
          <div className="relative aspect-[5/4] sm:aspect-[16/10] lg:aspect-[4/5]">
            <Image
              src="/images/egypt/tutankhamun-mask.jpg"
              alt="The gold funerary mask of Tutankhamun"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 45vw"
              className="object-cover object-[center_22%] transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171813]/75 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/75">
                From the collection · Egypt
              </p>
              <div className="mt-2 flex items-end justify-between gap-4">
                <div>
                  <h2 className="font-[family-name:var(--font-serif)] text-2xl sm:text-3xl">
                    The golden mask
                  </h2>
                  <p className="mt-1 text-sm text-white/75">Tutankhamun, c. 1323 BCE</p>
                </div>
                <span className="mb-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/50 transition-colors group-hover:bg-white group-hover:text-[#F2EEE7]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
