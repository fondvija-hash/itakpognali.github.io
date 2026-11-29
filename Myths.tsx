import { useState } from "react";
import Reveal, { SectionHeading } from "./Reveal";
import { cn } from "../utils/cn";

const MYTHS = [
  {
    myth: "«Пар — это просто водяной пар»",
    fact: "Аэрозоль — не вода",
    text: "Вейп испаряет аэрозоль из пропиленгликоля, глицерина, никотина и продуктов распада ароматизаторов. При нагреве до 200–350 °C часть веществ распадается — в паре находят формальдегид и акролеин в следовых количествах.",
  },
  {
    myth: "«Вейпинг полностью безвреден»",
    fact: "Меньше вреда — не значит без вреда",
    text: "По оценке Public Health England, аэрозоль содержит примерно на 95% меньше токсинов, чем сигаретный дым. Но никотин бьёт по сердечно-сосудистой системе, а долгосрочные эффекты ингаляций ароматизаторов ещё изучаются.",
  },
  {
    myth: "«Без никотина — без последствий»",
    fact: "Ароматизаторы тоже химия",
    text: "Даже жидкости 0 мг при нагревании дают продукты распада. Некоторые диацетил-содержащие ароматы связывают с облитерирующим бронхиолитом. «Безникотиновый» ≠ «безопасный».",
  },
  {
    myth: "«Вейп помогает бросить курить»",
    fact: "Инструмент — не панацея",
    text: "В Великобритании вейпы официально входят в программу отказа от курения. Но для тех, кто никогда не курил, вейп — это дверь в никотиновую зависимость, а не выход из неё.",
  },
];

function FlipCard({ item, index }: { item: (typeof MYTHS)[number]; index: number }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      onClick={() => setFlipped(!flipped)}
      className="perspective-1200 block h-80 w-full text-left focus:outline-none"
      aria-label={`Карточка ${index + 1}: перевернуть`}
    >
      <div
        className={cn(
          "preserve-3d relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
          flipped && "rotate-y-180"
        )}
      >
        {/* лицевая сторона — миф */}
        <div className="backface-hidden absolute inset-0 flex flex-col rounded-2xl border border-fog bg-ink/70 p-7 backdrop-blur">
          <span className="w-fit rounded-full border border-rose-400/40 bg-rose-400/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-rose-400">
            Миф
          </span>
          <p className="mt-6 flex-1 font-display text-xl font-bold leading-snug text-mist md:text-2xl">
            {item.myth}
          </p>
          <span className="mt-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-ash">
            Нажмите, чтобы узнать правду
            <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-ash" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12a9 9 0 1 1-3-6.7" />
              <path d="M21 3v6h-6" />
            </svg>
          </span>
        </div>

        {/* обратная сторона — факт */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col rounded-2xl border border-aqua/40 bg-gradient-to-br from-vapor/15 to-aqua/10 p-7 backdrop-blur">
          <span className="w-fit rounded-full border border-aqua/50 bg-aqua/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-aqua">
            Факт
          </span>
          <p className="mt-5 font-display text-lg font-bold text-mist md:text-xl">{item.fact}</p>
          <p className="mt-3 flex-1 overflow-y-auto text-sm leading-relaxed text-mist/80">{item.text}</p>
          <span className="mt-4 text-[11px] font-bold uppercase tracking-widest text-ash">
            Нажмите, чтобы вернуться
          </span>
        </div>
      </div>
    </button>
  );
}

export default function Myths() {
  return (
    <section id="myths" className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute -right-40 top-1/4 h-96 w-96 rounded-full bg-vapor/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          kicker="Мифы и правда"
          title={<>Во что <span className="text-gradient">верить не стоит</span></>}
          text="Вокруг вейпинга слишком много маркетинга и страшилок. Переворачивайте карточки — на обороте только проверяемые факты."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {MYTHS.map((m, i) => (
            <Reveal key={i} delay={i * 100}>
              <FlipCard item={m} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
