import { useEffect, useRef } from "react";
import heroDevice from "../assets/hero-device.png";

/* ------- генеративный пар на canvas ------- */
function VaporCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    const COLORS = ["168,85,247", "34,211,238", "232,121,249"];

    interface P {
      x: number; y: number; r: number; vx: number; vy: number;
      alpha: number; max: number; life: number; phase: number; color: string;
    }

    const spawn = (initial = false): P => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : h + Math.random() * h * 0.4,
      r: 26 + Math.random() * 70,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(0.25 + Math.random() * 0.55),
      alpha: 0,
      max: 0.04 + Math.random() * 0.075,
      life: 0,
      phase: Math.random() * Math.PI * 2,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    });

    let particles: P[] = [];

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * DPR;
      canvas.height = h * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      const count = Math.min(90, Math.floor((w * h) / 16000));
      particles = Array.from({ length: count }, () => spawn(true));
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.life += 1;
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.life / 110 + p.phase) * 0.35;
        p.r += 0.06;

        const fadeIn = Math.min(p.life / 160, 1);
        const fadeOut = Math.max(0, Math.min(1, p.y / (h * 0.55)));
        p.alpha = p.max * fadeIn * fadeOut;

        if (p.y < -p.r * 2) Object.assign(p, spawn());

        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, `rgba(${p.color},${p.alpha})`);
        g.addColorStop(1, `rgba(${p.color},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    resize();
    tick();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden />;
}

/* ------------------------------------------- */

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16">
      {/* фон */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,#1b0b36_0%,#050508_55%)]" />
      <div className="absolute -right-52 top-1/3 h-[34rem] w-[34rem] rounded-full bg-vapor/15 blur-[140px]" />
      <div className="absolute -left-52 bottom-0 h-[28rem] w-[28rem] rounded-full bg-aqua/10 blur-[140px]" />
      <VaporCanvas />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        {/* текст */}
        <div>
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-vapor/30 bg-vapor/10 px-4 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aqua opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-aqua" />
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-vapor-soft">
              Информационный портал · 18+
            </span>
          </div>

          <h1 className="font-display text-[2.6rem] font-black leading-[1.05] text-mist sm:text-6xl xl:text-[5.2rem]">
            ПАР,
            <br />
            <span className="text-gradient">А НЕ ДЫМ.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-ash md:text-lg">
            Всё о вейпинге в одном месте: как устроены устройства, из чего состоят жидкости,
            где заканчиваются мифы и начинается наука — и почему это касается только взрослых.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#devices"
              className="glow-violet group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-vapor to-aqua px-7 py-4 font-body text-sm font-bold uppercase tracking-widest text-void transition-transform duration-300 hover:scale-[1.04] active:scale-100"
            >
              Исследовать устройства
              <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-void transition-transform duration-300 group-hover:translate-x-1" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a
              href="#safety"
              className="inline-flex items-center gap-3 rounded-xl border border-fog px-7 py-4 font-body text-sm font-bold uppercase tracking-widest text-ash transition-colors duration-300 hover:border-aqua/50 hover:text-mist"
            >
              Правила безопасности
            </a>
          </div>

          {/* мини-факты */}
          <div className="mt-14 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-2xl border border-fog bg-fog">
            {[
              { k: "2003", v: "первый современный вейп" },
              { k: "PG / VG", v: "основа любой жидкости" },
              { k: "0", v: "смол и продуктов горения" },
            ].map((s) => (
              <div key={s.k} className="bg-ink/80 px-4 py-5 text-center backdrop-blur">
                <p className="font-display text-lg font-bold text-gradient md:text-xl">{s.k}</p>
                <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-wider text-ash md:text-[11px]">{s.v}</p>
              </div>
            ))}
          </div>
        </div>

        {/* изображение */}
        <div className="relative hidden justify-center lg:flex">
          <div className="absolute inset-0 m-auto h-72 w-72 animate-spin-slower rounded-full border border-dashed border-vapor/25" />
          <div className="absolute inset-0 m-auto h-96 w-96 rounded-full border border-vapor/10" />
          <img
            src={heroDevice}
            alt="Вейп-устройство в облаке неонового пара"
            className="animate-float relative z-10 max-h-[540px] w-auto rounded-[2.5rem] [mask-image:radial-gradient(circle_at_center,black_62%,transparent_98%)]"
          />
          <div className="glow-violet absolute bottom-8 left-1/2 h-8 w-3/4 -translate-x-1/2 rounded-full bg-vapor/30 blur-2xl" />
        </div>
      </div>

      {/* скролл-индикатор */}
      <a
        href="#stats"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-ash transition-colors hover:text-mist md:flex"
        aria-label="Листайте вниз"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.35em]">листай вниз</span>
        <span className="h-12 w-px overflow-hidden bg-fog">
          <span className="block h-1/2 w-full animate-[float_2.2s_ease-in-out_infinite] bg-gradient-to-b from-vapor to-aqua" />
        </span>
      </a>
    </section>
  );
}
