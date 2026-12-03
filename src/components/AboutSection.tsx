import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 border-b border-[#23211D] bg-[#0F0E0C] text-[#F2EEE7]"
    >
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1fr_0.7fr] lg:items-end lg:gap-20 lg:px-10">
        <div>
          <p className="text-xs tracking-wide text-[#C99A45]">A little more context</p>
          <h2
            id="about-heading"
            className="mt-3 max-w-2xl font-[family-name:var(--font-serif)] text-3xl font-normal leading-tight tracking-tight sm:text-4xl"
          >
            Good looking takes time. We help you spend it well.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#A8A398] sm:text-base">
            Pastora is a small companion for exploring museum objects. Find an
            artifact, get to know its history, and notice the details that can
            be easy to miss in a gallery.
          </p>
        </div>

        <div className="border-t border-[#2A2722] pt-5">
          <p className="max-w-lg text-sm leading-6 text-[#A8A398]">
            Browse at your own pace, listen to narration, or open a 3D view where
            one is available. The camera guide can also identify supported
            objects.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
            <Link
              href="/timeline"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C99A45] hover:text-[#D8AD5C]"
            >
              Browse the timeline <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/scan"
              className="inline-flex items-center gap-1.5 text-sm text-[#A8A398] hover:text-[#F2EEE7]"
            >
              Try the camera guide <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
