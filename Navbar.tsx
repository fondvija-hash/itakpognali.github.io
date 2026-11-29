import { useEffect, useState } from "react";
import { cn } from "../utils/cn";

const LINKS = [
  { href: "#history", label: "История" },
  { href: "#devices", label: "Устройства" },
  { href: "#liquids", label: "Жидкости" },
  { href: "#myths", label: "Мифы" },
  { href: "#safety", label: "Безопасность" },
  { href: "#faq", label: "FAQ" },
];

function Logo() {
  return (
    <a href="#top" className="group flex items-center gap-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-vapor/40 bg-vapor/10 transition-colors duration-300 group-hover:bg-vapor/20">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="url(#nav-g)" strokeWidth="2" strokeLinecap="round">
          <defs>
            <linearGradient id="nav-g" x1="0" y1="0" x2="24" y2="24">
              <stop offset="0" stopColor="#e879f9" />
              <stop offset="1" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <path d="M3 19c1.6-1.6 1.6-4.8 4-4.8s2.4 3.2 4 3.2 2.4-4.8 4-4.8 2.4 1.6 4 1.6" />
          <path d="M12 3c-3 3.6 3 4.8 0 8.4" opacity="0.65" />
        </svg>
      </span>
      <span className="font-display text-sm font-bold tracking-wide text-mist md:text-base">
        VAPE<span className="text-gradient">//</span>CULTURE
      </span>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "glass py-3" : "bg-transparent py-5"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8">
        <Logo />

        <nav className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] font-semibold text-ash transition-colors duration-300 hover:text-mist"
            >
              {l.label}
            </a>
          ))}
          <span className="rounded-full border border-vapor/40 bg-vapor/10 px-3 py-1 text-[11px] font-bold text-vapor-soft">
            18+
          </span>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Меню"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-fog text-mist lg:hidden"
        >
          <div className="flex flex-col gap-1.5">
            <span className={cn("h-0.5 w-5 bg-current transition-transform duration-300", open && "translate-y-2 rotate-45")} />
            <span className={cn("h-0.5 w-5 bg-current transition-opacity duration-300", open && "opacity-0")} />
            <span className={cn("h-0.5 w-5 bg-current transition-transform duration-300", open && "-translate-y-2 -rotate-45")} />
          </div>
        </button>
      </div>

      {/* mobile menu */}
      <div
        className={cn(
          "fixed inset-0 top-0 -z-10 flex flex-col items-center justify-center gap-2 bg-void/95 pt-20 backdrop-blur-xl transition-all duration-500 lg:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        {LINKS.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            style={{ transitionDelay: `${i * 60}ms` }}
            className={cn(
              "font-display text-2xl font-bold text-mist transition-all duration-500 hover:text-vapor-soft",
              open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            )}
          >
            {l.label}
          </a>
        ))}
        <span className="mt-6 rounded-full border border-vapor/40 bg-vapor/10 px-4 py-1.5 text-xs font-bold text-vapor-soft">
          18+ только для взрослых
        </span>
      </div>
    </header>
  );
}
