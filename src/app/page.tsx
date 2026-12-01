import Link from "next/link";
import { ArrowUpRight, Box, Camera, Headphones, Scan } from "lucide-react";
import { EXHIBITS, CATEGORIES, getExhibitsByCategory } from "@/data/exhibits";
import { Navbar } from "@/components/Navbar";
import { LandingHero } from "@/components/LandingHero";
import { AboutSection } from "@/components/AboutSection";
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

  const models3dCount = EXHIBITS.filter(
    (e) => Boolean(e.sketchfabId || e.model3dUrl),
  ).length;

  return (
    <main className="min-h-screen bg-[#0B0B0B] text-[#F2EEE7]">
      <Navbar />

      <LandingHero
        totalExhibits={EXHIBITS.length}
        totalWings={exhibitions.length}
        models3dCount={models3dCount}
      />

      {/* How Pastora Works */}
      <section className="border-b border-[#23211D] bg-[#0F0E0C]">
        <div className="mx-auto grid max-w-5xl divide-y divide-[#23211D] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            {
              num: "01",
              icon: Camera,
              title: "Point & Identify",
              desc: "Recognize exhibits instantly with Cloud Vision or Free On-Device AI — no setup required.",
            },
            {
              num: "02",
              icon: Headphones,
              title: "Listen & Trace History",
              desc: "Hear curator-written audio guides alongside chronological provenance timelines and material notes.",
            },
            {
              num: "03",
              icon: Box,
              title: "Inspect in 3D",
              desc: `Rotate ${models3dCount} verified photogrammetry reconstructions right inside your mobile browser.`,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.num} className="px-6 py-9">
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[#C99A45]/80">
                    {item.num}
                  </span>
                  <Icon className="h-4 w-4 text-[#C99A45]/65" />
                </div>
                <p className="mt-4 font-[family-name:var(--font-serif)] text-xl font-medium text-[#F2EEE7]">
                  {item.title}
                </p>
                <p className="mt-2 text-sm font-light leading-relaxed text-[#858585]">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* About Pastora */}
      <AboutSection />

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

      {/* Closing Gallery CTA */}
      <section className="border-b border-[#23211D] bg-[#0E0D0B]">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-8 px-6 py-16 md:flex-row md:items-center sm:py-20">
          <div className="max-w-xl">
            <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.26em] text-[#C99A45]">
              Mobile Gallery Companion
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-serif)] text-3xl font-medium tracking-tight text-[#F2EEE7] sm:text-4xl">
              Standing in front of an exhibit?
            </h2>
            <p className="mt-2.5 text-sm font-light leading-relaxed text-[#858585] sm:text-base">
              Open the camera scanner or browse the chronological archive from 2500 BCE to the Apollo era.
            </p>
          </div>
          <div className="flex flex-wrap gap-3.5">
            <Link
              href="/scan"
              className="group inline-flex items-center gap-2.5 bg-[#C99A45] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0B] transition hover:bg-[#D8AD5C]"
            >
              <Camera className="h-4 w-4" />
              Open Scanner
              <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/timeline"
              className="inline-flex items-center gap-2 border border-[#2A2722] bg-[#111111] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F2EEE7] transition hover:border-[#C99A45]/60 hover:text-[#C99A45]"
            >
              View Timeline
            </Link>
          </div>
        </div>
      </section>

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
