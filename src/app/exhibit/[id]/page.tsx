import Link from "next/link";
import Image from "next/image";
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
    <main className="min-h-screen bg-[#0B0B0B] text-[#F2EEE7]">
      {/* Header */}
      <header className="border-b border-[#C99A45]/20">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#F2EEE7]/50 transition hover:text-[#C99A45]"
          >
            <ArrowLeft className="h-4 w-4" />
            All Exhibits
          </Link>
          <Link
            href="/scan"
            className="flex items-center gap-2 bg-[#C99A45] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#0B0B0B] transition hover:bg-[#D8AD5C]"
          >
            <Camera className="h-3.5 w-3.5" />
            Scan Next
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
        {/* Meta header */}
        <div className="border-b border-[#C99A45]/15 pb-7">
          <p className="text-xs tracking-wide text-[#C99A45]">
            {exhibit.code} · {exhibit.room}
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl font-normal tracking-tight sm:text-5xl">
            {exhibit.title}
          </h1>
          <p className="mt-2 text-sm text-[#A8A398]">{exhibit.era}</p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#B5AEA1] sm:text-lg">
            {exhibit.summary}
          </p>

          {exhibit.imageUrl && (
            <div className="relative mt-7 aspect-[16/9] overflow-hidden bg-[#121212]">
              <Image
                src={exhibit.imageUrl}
                alt={exhibit.imageAlt ?? exhibit.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 896px"
                className="object-cover"
              />
            </div>
          )}

          <dl className="mt-7 grid grid-cols-2 gap-5 border-t border-[#23211D] pt-5 text-sm sm:grid-cols-3">
            {[
              { label: "Origin", value: exhibit.origin },
              { label: "Material", value: exhibit.material },
              { label: "Dimensions", value: exhibit.dimensions },
            ].map((d) => (
              <div key={d.label}>
                <dt className="text-xs text-[#858585]">
                  {d.label}
                </dt>
                <dd className="mt-1.5 font-medium text-[#F2EEE7]">{d.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-7">
          <ExhibitContent exhibit={exhibit} />
        </div>

        {/* Prev / Next */}
        <div className="mt-10 flex items-center justify-between border-t border-[#C99A45]/15 pt-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#F2EEE7]/40 transition hover:text-[#C99A45]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Collection
          </Link>
          <Link
            href="/scan"
            className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#F2EEE7]/40 transition hover:text-[#C99A45]"
          >
            <Scan className="h-3.5 w-3.5" />
            Scan Another Exhibit
          </Link>
        </div>
      </article>
    </main>
  );
}
