"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Box, Camera, Landmark, Menu, Search, X } from "lucide-react";
import { EXHIBITS } from "@/data/exhibits";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Explore", href: "/#explore-ancient-egypt" },
  { label: "Collections", href: "/#collection", pill: true },
  { label: "Timeline", href: "/timeline" },
  { label: "About", href: "/#about" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      const id = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(id);
    }
    setQuery("");
  }, [searchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return EXHIBITS.slice(0, 8);
    return EXHIBITS.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        e.era.toLowerCase().includes(q) ||
        e.origin.toLowerCase().includes(q) ||
        e.room.toLowerCase().includes(q),
    ).slice(0, 12);
  }, [query]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#23211D] bg-[#0B0B0B]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
          {/* Left: Brand */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 text-[#F2EEE7] transition hover:opacity-90"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#C99A45]/40 bg-[#C99A45]/10">
              <Landmark className="h-4 w-4 text-[#C99A45]" />
            </span>
            <span className="font-[family-name:var(--font-serif)] text-xl font-semibold tracking-tight">
              Past<span className="text-[#C99A45]">ora</span>
            </span>
          </Link>

          {/* Center: Desktop Nav Links + Scan CTA */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1.5 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/timeline"
                  ? pathname === "/timeline"
                  : item.pill && pathname === "/";
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-[#C99A45]/15 text-[#C99A45]"
                      : "text-[#F2EEE7]/75 hover:bg-white/5 hover:text-[#F2EEE7]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/scan"
              className="ml-1.5 inline-flex items-center gap-1.5 rounded-lg bg-[#C99A45] px-4 py-2 text-sm font-semibold text-[#0B0B0B] transition hover:bg-[#D8AD5C]"
            >
              <Camera className="h-3.5 w-3.5" />
              Scan
            </Link>
          </nav>

          {/* Right: Search bar + Mobile controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search exhibits"
              className="hidden items-center gap-3 rounded-xl border border-[#2A2722] bg-[#121212] px-3.5 py-2 text-sm text-[#858585] transition hover:border-[#C99A45]/45 hover:text-[#F2EEE7] sm:flex"
            >
              <Search className="h-4 w-4 shrink-0 text-[#858585]" />
              <span className="pr-4 text-xs sm:text-sm">Search exhibits…</span>
              <kbd className="rounded border border-[#2A2722] bg-[#0B0B0B] px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-[#858585]">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search exhibits"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#2A2722] bg-[#121212] text-[#F2EEE7]/80 transition hover:border-[#C99A45]/50 hover:text-[#C99A45] sm:hidden"
            >
              <Search className="h-4 w-4" />
            </button>

            <Link
              href="/scan"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C99A45] px-3 py-2 text-xs font-semibold text-[#0B0B0B] transition hover:bg-[#D8AD5C] lg:hidden"
            >
              <Camera className="h-3.5 w-3.5" />
              Scan
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#2A2722] bg-[#121212] text-[#F2EEE7]/80 transition hover:border-[#C99A45]/50 hover:text-[#C99A45] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#23211D] bg-[#0B0B0B] px-5 py-4 lg:hidden">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#F2EEE7]/85 transition hover:bg-[#C99A45]/10 hover:text-[#C99A45]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Command-K Search Modal */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search museum exhibits"
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-16 backdrop-blur-sm sm:pt-24"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#C99A45]/35 bg-[#111111] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[#23211D] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[#C99A45]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && results[0]) {
                    setSearchOpen(false);
                    router.push(`/exhibit/${results[0].id}`);
                  }
                }}
                placeholder="Search 70 exhibits, eras, origins, or rooms…"
                className="w-full bg-transparent text-sm text-[#F2EEE7] placeholder:text-[#858585] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="rounded border border-[#2A2722] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-[#858585] hover:text-[#F2EEE7]"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[60vh] divide-y divide-[#23211D] overflow-y-auto">
              {results.length === 0 ? (
                <p className="px-5 py-8 text-center text-sm text-[#858585]">
                  No exhibits matched &ldquo;{query}&rdquo;.
                </p>
              ) : (
                results.map((exhibit) => (
                  <Link
                    key={exhibit.id}
                    href={`/exhibit/${exhibit.id}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center gap-4 px-4 py-3 transition hover:bg-[#C99A45]/10"
                  >
                    <div className="relative h-12 w-10 shrink-0 overflow-hidden rounded border border-[#23211D] bg-[#0B0B0B]">
                      {exhibit.imageUrl && (
                        <Image
                          src={exhibit.imageUrl}
                          alt={exhibit.title}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="truncate font-[family-name:var(--font-serif)] text-base font-medium text-[#F2EEE7]">
                          {exhibit.title}
                        </p>
                        {(exhibit.sketchfabId || exhibit.model3dUrl) && (
                          <span className="inline-flex shrink-0 items-center gap-1 rounded border border-[#C99A45]/40 px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[9px] uppercase text-[#C99A45]">
                            <Box className="h-2.5 w-2.5" />
                            3D
                          </span>
                        )}
                      </div>
                      <p className="truncate text-xs text-[#858585]">
                        {exhibit.category} · {exhibit.era}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#858585]" />
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
