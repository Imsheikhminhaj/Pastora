import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Camera, Scan } from "lucide-react";
import { EXHIBITS, getExhibitById } from "@/data/exhibits";
import { ExhibitContent } from "@/components/ExhibitContent";

export function generateStaticParams() {
  return EXHIBITS.map((exhibit) => ({ id: exhibit.id }));
}

export default async function ExhibitPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const exhibit = getExhibitById(id);

  if (!exhibit) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#F5F0E8]">
      {/* Header */}
      <header className="border-b border-[#C9A96E]/20">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#F5F0E8]/50 transition hover:text-[#C9A96E]"
          >
            <ArrowLeft className="h-4 w-4" />
            All Exhibits
          </Link>
          <Link
            href="/scan"
            className="flex items-center gap-2 bg-[#C9A96E] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#0A0A0A] transition hover:bg-[#D4B87A]"
          >
            <Camera className="h-3.5 w-3.5" />
            Scan Next
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
        {/* Meta header */}
        <div className="border-b border-[#C9A96E]/15 pb-7">
          <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-widest text-[#C9A96E]/60">
            {exhibit.code} · {exhibit.room}
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-serif)] text-4xl font-medium tracking-tight sm:text-5xl">
            {exhibit.title}
          </h1>
          <p className="mt-2 text-sm font-light text-[#F5F0E8]/50">{exhibit.era}</p>
          <p className="mt-5 text-base font-light leading-relaxed text-[#F5F0E8]/70">
            {exhibit.summary}
          </p>

          <dl className="mt-7 grid grid-cols-2 gap-5 border-t border-[#C9A96E]/10 pt-5 text-xs sm:grid-cols-3">
            {[
              { label: "Origin", value: exhibit.origin },
              { label: "Material", value: exhibit.material },
              { label: "Dimensions", value: exhibit.dimensions },
            ].map((d) => (
              <div key={d.label}>
                <dt className="font-[family-name:var(--font-mono)] uppercase tracking-widest text-[#C9A96E]/50">
                  {d.label}
                </dt>
                <dd className="mt-1.5 font-medium text-[#F5F0E8]">{d.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-7">
          <ExhibitContent exhibit={exhibit} />
        </div>

        {/* Prev / Next */}
        <div className="mt-10 flex items-center justify-between border-t border-[#C9A96E]/15 pt-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#F5F0E8]/40 transition hover:text-[#C9A96E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Collection
          </Link>
          <Link
            href="/scan"
            className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#F5F0E8]/40 transition hover:text-[#C9A96E]"
          >
            <Scan className="h-3.5 w-3.5" />
            Scan Another Exhibit
          </Link>
        </div>
      </article>
    </main>
  );
}
