import Reveal, { SectionHeading } from "./Reveal";
import imgPod from "../assets/device-pod.jpg";
import imgDisposable from "../assets/device-disposable.jpg";
import imgMod from "../assets/device-mod.jpg";
import imgMech from "../assets/device-mech.jpg";
import { cn } from "../utils/cn";

const DEVICES = [
  {
    img: imgPod,
    name: "POD-система",
    level: "Новичок",
    levelColor: "text-aqua border-aqua/40 bg-aqua/10",
    tagline: "Компактный формат с картриджами",
    specs: [
      { k: "Затяжка", v: "MTL (сигаретная)" },
      { k: "Мощность", v: "8–20 Вт" },
      { k: "Обслуживание", v: "Смена картриджа" },
    ],
    text: "Лучший выбор первого устройства: маленькая мощность, затяжка как у сигареты, солевые жидкости. Почти не требует знаний.",
  },
  {
    img: imgDisposable,
    name: "Одноразка",
    level: "Пробный формат",
    levelColor: "text-vapor-soft border-vapor/40 bg-vapor/10",
    tagline: "Готовое устройство без зарядки",
    specs: [
      { k: "Затяжка", v: "MTL" },
      { k: "Ресурс", v: "600–5000 затяжек" },
      { k: "Обслуживание", v: "Не требует" },
    ],
    text: "Самый спорный формат: удобен, но создаёт горы пластика и часто содержит солевой никотин в высоких дозировках. Утилизируйте ответственно.",
  },
  {
    img: imgMod,
    name: "Боксмод + атомайзер",
    level: "Продвинутый",
    levelColor: "text-amber-300 border-amber-300/40 bg-amber-300/10",
    tagline: "Полный контроль над паром",
    specs: [
      { k: "Затяжка", v: "DTL (в лёгкие)" },
      { k: "Мощность", v: "5–200 Вт" },
      { k: "Обслуживание", v: "Сменные испарители" },
    ],
    text: "Регулировка мощности и обдува, огромные облака пара и максимум вкуса. Требует понимания сопротивлений и аккуратности с зарядкой.",
  },
  {
    img: imgMech,
    name: "Мехмод",
    level: "Только эксперт",
    levelColor: "text-rose-400 border-rose-400/40 bg-rose-400/10",
    tagline: "Труба без электроники",
    specs: [
      { k: "Затяжка", v: "RDA / RBA" },
      { k: "Мощность", v: "Без ограничений" },
      { k: "Защиты", v: "Нет" },
    ],
    text: "Без плат и защит: всё зависит от намотки и аккумулятора. Ошибки приводят к авариям. Категорически не для новичков — нужны знания закона Ома.",
  },
];

export default function Devices() {
  return (
    <section id="devices" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          kicker="Устройства"
          title={<>Четыре <span className="text-gradient">типа девайсов</span></>}
          text="От картриджных систем до труб без электроники. Уровень сложности растёт слева направо — как и требования к знаниям о безопасности."
        />

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {DEVICES.map((d, i) => (
            <Reveal key={d.name} delay={i * 110}>
              <article className="card-hover group flex h-full flex-col overflow-hidden rounded-2xl border border-fog bg-ink/70 backdrop-blur">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={d.img}
                    alt={d.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                  <span className={cn("absolute left-4 top-4 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-widest backdrop-blur", d.levelColor)}>
                    {d.level}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-bold text-mist">{d.name}</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-aqua">{d.tagline}</p>

                  <div className="mt-5 space-y-2 border-t border-fog pt-4">
                    {d.specs.map((s) => (
                      <div key={s.k} className="flex justify-between gap-4 text-xs">
                        <span className="text-ash">{s.k}</span>
                        <span className="text-right font-semibold text-mist/90">{s.v}</span>
                      </div>
                    ))}
                  </div>

                  <p className="mt-5 flex-1 text-[13px] leading-relaxed text-ash">{d.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-10 flex items-start gap-4 rounded-2xl border border-aqua/20 bg-aqua/5 p-5 md:p-6">
            <svg viewBox="0 0 24 24" className="mt-0.5 h-6 w-6 shrink-0 stroke-aqua" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4M12 8h.01" />
            </svg>
            <p className="text-sm leading-relaxed text-ash">
              <span className="font-bold text-mist">Как выбрать первое устройство?</span> Если вы
              взрослый курильщик и хотите снизить вред — начните с простой POD-системы низкой
              мощности. Если вы не курите — вам не нужен вейп вовсе: никотин вызывает зависимость.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
