import { Cormorant_Garamond } from "next/font/google";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

/* Put your statue / gallery photo in /public and point to it here.
   Best results: a dark, moody photo with the subject on the right half. */
const HERO_IMAGE = "/hero-statue.jpg";

const gold = "#d9ad6f";

const features = [
  { title: "Scan", text: "Point your camera at an exhibit", icon: "phone" },
  { title: "Discover", text: "Get historical insights, media and context", icon: "layers" },
  { title: "Explore", text: "View 3D reconstructions and related collections", icon: "cube" },
];

const links = ["Home", "Explore", "AR Guide", "Collections", "About"];

function Icon({ name, size = 22 }) {
  const p = {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none",
    stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round",
    "aria-hidden": true,
  };
  switch (name) {
    case "museum":
      return (<svg {...p}><path d="M3 9l9-5 9 5H3zM5 9v8M9 9v8M15 9v8M19 9v8M3 20h18M4 17h16" /></svg>);
    case "phone":
      return (<svg {...p}><rect x="7" y="2.5" width="10" height="19" rx="2.2" /><path d="M11 18.5h2" /></svg>);
    case "scan":
      return (<svg {...p}><path d="M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3" /><circle cx="12" cy="12" r="2.2" /></svg>);
    case "play":
      return (<svg {...p} fill="currentColor" stroke="none"><path d="M7 4.5v15l12-7.5z" /></svg>);
    case "layers":
      return (<svg {...p}><path d="M12 3l9 5-9 5-9-5 9-5zM3 12.5l9 5 9-5M3 16.5l9 5 9-5" /></svg>);
    case "cube":
      return (<svg {...p}><path d="M12 2.5l8.5 4.7v9.6L12 21.5l-8.5-4.7V7.2L12 2.5zM3.5 7.2L12 12l8.5-4.8M12 12v9.5" /></svg>);
    case "chevron":
      return (<svg {...p}><path d="M9 5l7 7-7 7" /></svg>);
    default:
      return null;
  }
}

export default function Hero() {
  return (
    <section
      className={`${serif.className} relative isolate flex min-h-screen flex-col overflow-hidden bg-[#0b0a08] text-[#f4ede0]`}
    >
      <style>{`
        a:focus-visible, button:focus-visible { outline: 2px solid ${gold}; outline-offset: 4px; }
        @keyframes scan-sweep { 0%, 100% { top: 6%; opacity: 0; } 15%, 85% { opacity: .9; } 50% { top: 92%; } }
        @keyframes hero-in { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        .scan-line { animation: scan-sweep 4.5s ease-in-out infinite; }
        .hero-in { animation: hero-in 1s cubic-bezier(.2,.7,.2,1) both; }
        @media (prefers-reduced-motion: reduce) { .scan-line, .hero-in { animation: none; } }
      `}</style>

      {/* Background photo with warm gallery-light fallback */}
      <div
        className="absolute inset-0 -z-30 bg-cover bg-[position:70%_center]"
        style={{
          backgroundImage: `url('/hero.jpeg'), radial-gradient(ellipse at 72% 40%, #5a4328 0%, #21190f 38%, #0b0a08 75%)`,
        }}
      />
      {/* Dark wash from the left so the text stays legible */}
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,#0b0a08_0%,rgba(11,10,8,.92)_32%,rgba(11,10,8,.35)_62%,rgba(11,10,8,.1)_100%)]" />
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,rgba(11,10,8,.85)_0%,transparent_22%,transparent_60%,rgba(11,10,8,.95)_100%)]" />
      {/* Light beam from the upper right */}
      <div className="pointer-events-none absolute -right-20 -top-24 -z-10 hidden h-[130%] w-[34%] rotate-[24deg] bg-[linear-gradient(180deg,rgba(255,226,170,.22),rgba(255,226,170,0)_75%)] blur-2xl md:block" />

      {/* Navigation */}
      <header className="relative z-10 flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-[5.5%]">
        <a href="#" className="flex items-center gap-4">
          <span style={{ color: gold }}><Icon name="museum" size={38} /></span>
          <span className="text-[28px] font-medium tracking-[0.06em]">MuseumVerse</span>
        </a>

        <nav className="hidden items-center gap-12 text-[19px] md:flex" aria-label="Primary">
          {links.map((l, i) => (
            <a
              key={l}
              href="#"
              aria-current={i === 0 ? "page" : undefined}
              className={`relative py-6 transition hover:text-[#d9ad6f] ${i === 0 ? "text-[#d9ad6f]" : "text-[#f4ede0]/90"}`}
            >
              {l}
              {i === 0 && <span className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-[#d9ad6f]" />}
            </a>
          ))}
        </nav>

        <a
          href="#"
          className="flex items-center gap-2.5 rounded-full border px-6 py-3 text-[18px] transition hover:bg-[#d9ad6f] hover:text-[#0b0a08]"
          style={{ borderColor: gold, color: gold }}
        >
          <Icon name="phone" size={18} />
          <span className="hidden sm:inline">Get the Guide</span>
        </a>
      </header>

      {/* Main */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1800px] flex-1 items-center px-6 py-16 md:px-[5.5%]">
        <div className="hero-in max-w-[760px]">
          <p className="flex items-center gap-5 text-[15px] uppercase tracking-[0.42em]" style={{ color: gold }}>
            <span className="h-px w-10 bg-current opacity-70" />
            <span>Your smart museum companion</span>
            <span className="hidden h-px w-20 bg-current opacity-70 sm:block" />
          </p>

          <h1 className="mt-10 text-[64px] font-medium leading-[1.02] tracking-[-0.01em] sm:text-[88px] lg:text-[112px]">
            Scan <span style={{ color: gold }}>·</span> Discover <span style={{ color: gold }}>·</span>
            <br />
            <span
              className="bg-clip-text italic text-transparent"
              style={{ backgroundImage: "linear-gradient(180deg,#f0cf9a 0%,#c4944f 100%)" }}
            >
              Experience
            </span>
          </h1>

          <p className="mt-9 max-w-[560px] text-[22px] leading-[1.45] text-[#f4ede0]/85">
            Turn every exhibit into an interactive story. Scan artifacts, uncover their
            history, explore multimedia, and even view 3D reconstructions — all in one place.
          </p>

          <div className="mt-12 flex flex-wrap gap-5">
            <a
              href="#"
              className="flex items-center gap-3 rounded-full px-9 py-[18px] text-[21px] font-medium text-[#1a130a] shadow-[0_10px_40px_-10px_rgba(217,173,111,.6)] transition hover:brightness-110"
              style={{ backgroundImage: "linear-gradient(180deg,#ebc690,#c99a58)" }}
            >
              <Icon name="scan" size={24} />
              Start Scanning
            </a>
            <a
              href="#"
              className="flex items-center gap-3 rounded-full border border-[#d9ad6f]/70 bg-black/30 px-9 py-[18px] text-[21px] backdrop-blur transition hover:bg-[#d9ad6f]/15"
            >
              <span style={{ color: gold }}><Icon name="play" size={18} /></span>
              See How It Works
            </a>
          </div>
        </div>

        {/* Scan frame, arc and exhibit card. Nudge the percentages to fit your photo. */}
        <div className="pointer-events-none absolute right-[3%] top-[12%] hidden h-[64%] w-[48%] lg:block" aria-hidden="true">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
            <path d="M8 100 C 8 40, 40 2, 66 2 C 90 2, 100 30, 100 62" stroke={gold} strokeOpacity=".4" strokeWidth=".25" vectorEffect="non-scaling-stroke" />
          </svg>

          <div className="absolute left-[18%] top-[22%] h-[56%] w-[36%]">
            {["left-0 top-0 border-l-2 border-t-2 rounded-tl-3xl", "right-0 top-0 border-r-2 border-t-2 rounded-tr-3xl", "left-0 bottom-0 border-l-2 border-b-2 rounded-bl-3xl", "right-0 bottom-0 border-r-2 border-b-2 rounded-br-3xl"].map((c) => (
              <span key={c} className={`absolute h-[22%] w-[22%] border-[#f4ede0]/85 ${c}`} />
            ))}
            <span className="scan-line absolute inset-x-[6%] h-px bg-gradient-to-r from-transparent via-[#f0cf9a] to-transparent" />
          </div>
        </div>

        <a
          href="#"
          className="absolute right-[3%] top-[40%] hidden w-[300px] items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.07] p-3.5 pr-5 shadow-2xl backdrop-blur-xl transition hover:bg-white/[0.12] lg:flex"
        >
          <span
            className="h-[62px] w-[62px] shrink-0 rounded-lg bg-cover bg-[position:78%_20%]"
            style={{ backgroundImage: `url('${HERO_IMAGE}'), linear-gradient(135deg,#6b5233,#2a1f12)`, backgroundSize: "340%" }}
          />
          <span className="flex-1">
            <span className="block text-[22px] italic leading-tight">Apollo Belvedere</span>
            <span className="mt-1 block text-[15px] text-[#f4ede0]/70">Greek, 2nd Century BCE</span>
          </span>
          <Icon name="chevron" size={20} />
        </a>
      </div>

      {/* Feature strip */}
      <div className="relative z-10 mx-auto w-full max-w-[1800px] px-6 pb-10 md:px-[5.5%]">
        <ul className="grid border-t border-white/15 pt-9 md:grid-cols-3">
          {features.map((f) => (
            <li
              key={f.title}
              className="flex items-center gap-6 py-4 md:justify-center md:border-l md:border-white/15 md:first:border-l-0"
            >
              <span style={{ color: gold }}><Icon name={f.icon} size={44} /></span>
              <span>
                <span className="block text-[28px] leading-tight">{f.title}</span>
                <span className="mt-1 block max-w-[300px] text-[18px] leading-snug text-[#f4ede0]/70">{f.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}