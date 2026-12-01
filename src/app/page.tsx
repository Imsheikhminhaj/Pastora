import Link from "next/link";
import { ArrowUpRight, Camera, Scan } from "lucide-react";
import { EXHIBITS, CATEGORIES, getExhibitsByCategory } from "@/data/exhibits";
import {
  ExhibitionSection,
  type ExhibitionMeta,
} from "@/components/ExhibitionSection";

const EXHIBITION_META: Record<string, ExhibitionMeta> = {
  "Ancient Egypt": {
    id: "explore-ancient-egypt",
    eyebrow: "Featured Exhibition · Nile Galleries",
    heading: "Explore Ancient Egypt",
    subtitle:
      "From Old Kingdom monumental limestone to New Kingdom royal gold — examine five landmark treasures through archival commentary, provenance timelines, and interactive 3D scans.",
    roomSummary: "Rooms 02–05",
  },
  "Ancient Greece & Rome": {
    id: "explore-greece-rome",
    eyebrow: "Classical Wing · Mediterranean Galleries",
    heading: "Explore Greece & Rome",
    subtitle:
      "Hellenistic marble, bronze athleticism, imperial portraiture, and Pompeian frescoes tracing the artistic canon of classical antiquity.",
    roomSummary: "Rooms 06–13",
  },
  "Ancient Near East": {
    id: "explore-near-east",
    eyebrow: "Antiquities Wing · Early Civilizations",
    heading: "Explore the Ancient World",
    subtitle:
      "Babylonian law codes and glazed lion reliefs alongside Qin dynasty guardians, Rapa Nui monoliths, and Khmer temple carvings.",
    roomSummary: "Rooms 14–18",
  },
  Medieval: {
    id: "explore-medieval",
    eyebrow: "Medieval Wing · Manuscripts & Relics",
    heading: "Explore the Medieval World",
    subtitle:
      "Illuminated gospels, embroidered battle chronicles, Norse royal ship burials, Byzantine gold mosaics, and imperial regalia.",
    roomSummary: "Rooms 19–23",
  },
  Renaissance: {
    id: "explore-renaissance",
    eyebrow: "European Galleries · 15th & 16th Century",
    heading: "Explore the Renaissance",
    subtitle:
      "Masterworks by Michelangelo, Leonardo da Vinci, Botticelli, and Raphael — bridging humanist anatomy, perspective, and chiaroscuro.",
    roomSummary: "Rooms 24–30",
  },
  "Asian Art": {
    id: "explore-asian-art",
    eyebrow: "East Asian Galleries · Woodblock, Bronze & Jade",
    heading: "Explore Asian Art",
    subtitle:
      "Ukiyo-e woodblock prints, Shang dynasty ritual bronzes, Han jade burial armour, and inlaid Goryeo celadon porcelain.",
    roomSummary: "Rooms 31–35",
  },
  "Pre-Columbian": {
    id: "explore-pre-columbian",
    eyebrow: "Americas Wing · Mesoamerica & Andes",
    heading: "Explore Pre-Columbian Americas",
    subtitle:
      "Basalt Mexica cosmology, Maya Long Count carved stelae, and monumental desert geoglyphs etched across the Peruvian pampa.",
    roomSummary: "Rooms 36–38",
  },
  "Modern Art": {
    id: "explore-modern-art",
    eyebrow: "Modern Wing · 19th & 20th Century",
    heading: "Explore Modern Art",
    subtitle:
      "Post-Impressionist skies, Symbolist gold leaf, bronze meditation, anti-war Cubism, and Surrealist landscapes.",
    roomSummary: "Rooms 39–43",
  },
  "Historical Artifacts": {
    id: "explore-historical-artifacts",
    eyebrow: "Archive & Innovation · Scrolls to Spaceflight",
    heading: "Explore Historical Milestones",
    subtitle:
      "Foundational manuscripts, royal jewels, the world's oldest analog computer, first powered flight, and the Apollo 11 Command Module.",
    roomSummary: "Rooms 44–50",
  },
  "Indian Heritage": {
    id: "explore-indian-heritage",
    eyebrow: "Subcontinent Galleries · Indus Valley to Mughal",
    heading: "Explore Indian Heritage",
    subtitle:
      "Bronze Harappan icons, Ashokan edicts, Chola lost-wax deities, rock-cut monolithic temples, and Mughal architectural landmarks.",
    roomSummary: "Rooms 51–70",
  },
};

export default function HomePage() {
  const exhibitions = CATEGORIES.map((category) => ({
    category,
    meta: EXHIBITION_META[category] ?? {
      id: `explore-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      eyebrow: "Museum Collection",
      heading: `Explore ${category}`,
      subtitle: `Curated artifacts from the ${category} wing.`,
      roomSummary: "Gallery Wing",
    },
    exhibits: getExhibitsByCategory(category),
  }));

  return (
    <main className="min-h-screen bg-[#0B0B0B] text-[#F2EEE7]">
      {/* Header */}
      <header className="border-b border-[#C99A45]/20">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center border border-[#C99A45]/50">
              <Scan className="h-4 w-4 text-[#C99A45]" />
            </span>
            <span className="font-[family-name:var(--font-serif)] text-lg tracking-wide">
              Pastora
            </span>
          </Link>
          <div className="flex items-center gap-5">
            <span className="hidden font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-widest text-[#858585] sm:inline">
              {String(EXHIBITS.length).padStart(2, "0")} Exhibits
            </span>
            <Link
              href="/scan"
              className="flex items-center gap-2 bg-[#C99A45] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B0B0B] transition hover:bg-[#D8AD5C]"
            >
              <Camera className="h-3.5 w-3.5" />
              Open Camera
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="border-b border-[#23211D]">
        <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
          <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.3em] text-[#C99A45]">
            Museum Audio &amp; Visual Guide
          </p>
          <h1 className="mt-6 max-w-3xl font-[family-name:var(--font-serif)] text-5xl font-medium leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
            Every artifact has a{" "}
            <span className="italic text-[#C99A45]">story</span> waiting to be
            uncovered.
          </h1>
          <p className="mt-7 max-w-xl text-base font-light leading-relaxed text-[#F2EEE7]/70">
            Point your camera at any supported exhibit for instant historical
            context, narrated audio guides, close-up details, and interactive 3D
            reconstructions.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/scan"
              className="group flex items-center gap-3 bg-[#C99A45] px-7 py-4 text-sm font-semibold uppercase tracking-wider text-[#0B0B0B] transition hover:bg-[#D8AD5C]"
            >
              <Camera className="h-4 w-4" />
              Start Camera Guide
              <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href="#collection"
              className="border border-[#C99A45]/40 px-7 py-4 text-sm font-medium uppercase tracking-wider text-[#C99A45] transition hover:border-[#C99A45] hover:bg-[#C99A45]/10"
            >
              Browse Collection
            </a>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-b border-[#23211D] bg-[#0F0E0C]">
        <div className="mx-auto grid max-w-5xl divide-y divide-[#23211D] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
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
              <span className="font-[family-name:var(--font-mono)] text-xs text-[#C99A45]/75">
                {item.num}
              </span>
              <p className="mt-2 font-[family-name:var(--font-serif)] text-lg font-medium">
                {item.title}
              </p>
              <p className="mt-1.5 text-sm font-light text-[#858585]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Wing Directory Jump Strip */}
      <nav
        id="collection"
        aria-label="Museum exhibitions directory"
        className="border-b border-[#23211D] bg-[#0B0B0B]"
      >
        <div className="mx-auto max-w-5xl px-6 py-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.24em] text-[#858585]">
              Gallery Wings · {exhibitions.length} Exhibitions · {EXHIBITS.length} Works
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {exhibitions.map(({ category, meta, exhibits }) => (
              <a
                key={meta.id}
                href={`#${meta.id}`}
                className="inline-flex items-center gap-2 border border-[#23211D] bg-[#111111] px-3.5 py-2 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[#F2EEE7]/80 transition hover:border-[#C99A45]/60 hover:text-[#C99A45]"
              >
                <span>{category}</span>
                <span className="text-[#858585]">
                  {String(exhibits.length).padStart(2, "0")}
                </span>
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Independent Exhibition Sections */}
      {exhibitions.map(({ meta, exhibits }) => (
        <ExhibitionSection key={meta.id} meta={meta} exhibits={exhibits} />
      ))}

      {/* Footer */}
      <footer className="border-t border-[#23211D] bg-[#0F0E0C]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
          <div className="flex items-center gap-2.5">
            <Scan className="h-3.5 w-3.5 text-[#C99A45]/60" />
            <span className="font-[family-name:var(--font-serif)] text-sm tracking-wide text-[#F2EEE7]/50">
              Pastora
            </span>
          </div>
          <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[#858585]">
            Smart Museum Companion
          </p>
        </div>
      </footer>
    </main>
  );
}
