import Link from "next/link";
import { ArrowUpRight, Compass, Globe, ShieldCheck } from "lucide-react";

const PILLARS = [
  {
    icon: Compass,
    title: "Zero-Barrier Access",
    desc: "Works directly inside any smartphone browser—no app downloads, tickets, or rental headsets required.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy-First Vision AI",
    desc: "Built-in Free On-Device recognition identifies artifacts locally right on your phone without third-party tracking.",
  },
  {
    icon: Globe,
    title: "Open Heritage Storytelling",
    desc: "Pairs archival provenance, spoken audio guides, and interactive 3D reconstructions across 10 world wings.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 border-b border-[#23211D] bg-[#0B0B0B] text-[#F2EEE7]"
    >
      <div className="mx-auto grid max-w-5xl gap-12 px-6 py-16 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        {/* Left: Editorial About Us Story */}
        <div>
          <p className="flex items-center gap-3 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.28em] text-[#C99A45]">
            <span className="inline-block h-px w-6 bg-[#C99A45]" />
            About Us · Curatorial Mission
          </p>

          <h2
            id="about-heading"
            className="mt-4 font-[family-name:var(--font-serif)] text-3xl font-medium leading-tight tracking-tight text-[#F2EEE7] sm:text-4xl"
          >
            Bringing the world&apos;s galleries to life from the palm of your
            hand.
          </h2>

          <div className="mt-6 space-y-4 text-sm font-light leading-relaxed text-[#F2EEE7]/75 sm:text-base">
            <p>
              Museums preserve millennia of human ingenuity, yet small wall
              placards rarely capture the drama, craft, and human stories
              behind an artifact. We created <strong className="font-medium text-[#F2EEE7]">Pastora</strong> to
              turn every smartphone into an intelligent, distraction-free museum
              companion.
            </p>
            <p>
              Instead of waiting in audio-guide queues or searching crowded
              catalogs, visitors simply point their camera at an exhibit to
              unlock historical context, narrated audio commentary, close-up
              material notes, and interactive 3D models—spanning 70 curated
              treasures from Ancient Egypt and Indian Heritage to the
              Renaissance and Modern Art.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#23211D] pt-6">
            <Link
              href="/scan"
              className="group inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#C99A45] transition hover:text-[#D8AD5C]"
            >
              Try Camera Companion
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/timeline"
              className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#858585] transition hover:text-[#F2EEE7]"
            >
              Browse Full Timeline
            </Link>
          </div>
        </div>

        {/* Right: Mission Pillars */}
        <div className="divide-y divide-[#23211D] border border-[#23211D] bg-[#111111]">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center border border-[#C99A45]/35 bg-[#C99A45]/10">
                    <Icon className="h-4 w-4 text-[#C99A45]" />
                  </span>
                  <h3 className="font-[family-name:var(--font-serif)] text-lg font-medium text-[#F2EEE7]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-sm font-light leading-relaxed text-[#858585]">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
