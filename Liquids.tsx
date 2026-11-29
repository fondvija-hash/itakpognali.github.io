import { useState } from "react";
import Reveal, { SectionHeading } from "./Reveal";
import imgLiquids from "../assets/liquids.jpg";
import { cn } from "../utils/cn";

/* --- логика миксера --- */

function profile(vg: number) {
  if (vg >= 80)
    return {
      title: "DTL · Плотный пар",
      text: "Глицерин доминирует: облака пара максимальны, вкус чуть мягче, удар по горлу почти отсутствует. Для мощных атомайзеров и «парения в лёгкие».",
      vapor: 95, taste: 60, hit: 20,
    };
  if (vg >= 60)
    return {
      title: "Баланс 70/30",
      text: "Универсальная классика: достаточно пара для удовольствия, вкус раскрыт, тротхит мягкий. Подходит большинству современных устройств.",
      vapor: 70, taste: 75, hit: 40,
    };
  if (vg >= 45)
    return {
      title: "MTL · Вкус вперёд",
      text: "Классика сигаретной затяжки: пропиленгликоль лучше проводит аромат, пар суше и меньше, удар по горлу ощутимый — как у лёгких сигарет.",
      vapor: 45, taste: 90, hit: 70,
    };
  return {
    title: "MTL · Максимум вкуса",
    text: "Максимальная концентрация PG: яркий вкус и выраженный тротхит, совсем немного пара. Только для сигаретной затяжки и низких мощностей.",
    vapor: 25, taste: 100, hit: 90,
  };
}

const NICOTINE = {
  freebase: {
    name: "Свободный никотин",
    dose: "3–12 мг/мл",
    text: "Классическая форма: резче бьёт по горлу, усваивается медленнее. Высокие дозировки некомфортны — поэтому подходит для умеренного потребления.",
  },
  salt: {
    name: "Солевой никотин",
    dose: "10–50 мг/мл",
    text: "Никотин в соли бензойной кислоты: затяжка мягкая, никотин усваивается почти мгновенно, как у сигареты. Высокие дозы — риск передозировки (никотиновое отравление).",
  },
} as const;

function Bar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="mb-1.5 flex justify-between text-[11px] font-bold uppercase tracking-widest">
        <span className="text-ash">{label}</span>
        <span className="text-mist">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-fog">
        <div className={cn("h-full rounded-full transition-all duration-700", color)} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export default function Liquids() {
  const [vg, setVg] = useState(70);
  const [nicType, setNicType] = useState<keyof typeof NICOTINE>("salt");
  const p = profile(vg);
  const nic = NICOTINE[nicType];

  return (
    <section id="liquids" className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-aqua/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          kicker="Жидкости"
          title={<>Анатомия <span className="text-gradient">жидкости для парения</span></>}
          text="Всего четыре компонента: пропиленгликоль (PG), растительный глицерин (VG), ароматизаторы и никотин. Соотношение PG/VG определяет характер пара — попробуйте настроить его ниже."
        />

        <div className="grid items-stretch gap-8 lg:grid-cols-2">
          {/* левая колонка: визуал */}
          <Reveal className="relative min-h-72 overflow-hidden rounded-3xl border border-fog">
            <img src={imgLiquids} alt="Жидкости для вейпа с ягодами" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-transparent" />
            <div className="absolute bottom-0 p-6 md:p-8">
              <p className="font-display text-xl font-bold text-mist md:text-2xl">
                Состав на <span className="text-gradient">95%</span> — это PG и VG
              </p>
              <div className="mt-5 space-y-3">
                {[
                  { name: "VG — растительный глицерин", desc: "даёт плотность и сладость пара" },
                  { name: "PG — пропиленгликоль", desc: "переносит вкус, даёт тротхит" },
                  { name: "Ароматизаторы", desc: "пищевые, термообработка меняет химию" },
                  { name: "Никотин", desc: "опционально; вызывает зависимость" },
                ].map((r) => (
                  <div key={r.name} className="flex items-baseline gap-3 text-sm">
                    <span className="text-gradient">✦</span>
                    <span className="font-semibold text-mist">{r.name}</span>
                    <span className="text-ash">— {r.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* правая колонка: микшер */}
          <Reveal delay={150}>
            <div className="glass flex h-full flex-col rounded-3xl p-6 md:p-8">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-mist md:text-xl">Интерактивный микшер</h3>
                <span className="rounded-full border border-vapor/30 bg-vapor/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-vapor-soft">
                  симуляция
                </span>
              </div>

              {/* соотношение */}
              <div className="mt-7">
                <div className="mb-2 flex items-end justify-between">
                  <span className="font-display text-3xl font-black text-gradient">
                    {100 - vg} / {vg}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-ash">PG / VG</span>
                </div>
                <div className="flex h-4 w-full gap-1 overflow-hidden rounded-full">
                  <div
                    className="h-full rounded-l-full bg-gradient-to-r from-aqua to-aqua/70 transition-all duration-500"
                    style={{ width: `${100 - vg}%` }}
                  />
                  <div
                    className="h-full rounded-r-full bg-gradient-to-r from-vapor to-vapor-soft transition-all duration-500"
                    style={{ width: `${vg}%` }}
                  />
                </div>

                <label className="mt-6 block">
                  <span className="mb-3 flex justify-between text-xs font-bold uppercase tracking-widest text-ash">
                    <span>Больше вкуса (PG)</span>
                    <span>Больше пара (VG)</span>
                  </span>
                  <input
                    type="range"
                    min={30}
                    max={90}
                    value={vg}
                    onChange={(e) => setVg(Number(e.target.value))}
                    style={{ ["--fill" as string]: `${((vg - 30) / 60) * 100}%` }}
                    aria-label="Соотношение VG"
                  />
                </label>
              </div>

              {/* профиль */}
              <div className="mt-7 rounded-2xl border border-fog bg-void/60 p-5">
                <p className="font-body text-base font-bold text-mist">{p.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ash">{p.text}</p>
                <div className="mt-5 grid grid-cols-3 gap-4">
                  <Bar label="Пар" value={p.vapor} color="bg-gradient-to-r from-vapor to-vapor-soft" />
                  <Bar label="Вкус" value={p.taste} color="bg-gradient-to-r from-aqua to-vapor" />
                  <Bar label="Тротхит" value={p.hit} color="bg-gradient-to-r from-rose-400 to-vapor" />
                </div>
              </div>

              {/* никотин */}
              <div className="mt-7">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-widest text-ash">Форма никотина</p>
                <div className="grid grid-cols-2 gap-3">
                  {(Object.keys(NICOTINE) as Array<keyof typeof NICOTINE>).map((k) => (
                    <button
                      key={k}
                      onClick={() => setNicType(k)}
                      className={cn(
                        "rounded-xl border px-4 py-3 text-sm font-bold transition-all duration-300",
                        nicType === k
                          ? "border-vapor/60 bg-vapor/15 text-mist glow-violet"
                          : "border-fog bg-void/40 text-ash hover:border-ash/40 hover:text-mist"
                      )}
                    >
                      {NICOTINE[k].name}
                    </button>
                  ))}
                </div>
                <div className="mt-4 rounded-2xl border border-fog bg-void/60 p-5">
                  <p className="flex items-center gap-3 text-sm font-bold text-mist">
                    {nic.name}
                    <span className="rounded-full border border-aqua/40 bg-aqua/10 px-2.5 py-0.5 text-[11px] font-bold text-aqua">
                      {nic.dose}
                    </span>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ash">{nic.text}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
