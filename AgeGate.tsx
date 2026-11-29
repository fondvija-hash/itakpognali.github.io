import { useEffect, useState } from "react";

export default function AgeGate({ onVerify }: { onVerify: () => void }) {
  const [denied, setDenied] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-void/90 px-5 backdrop-blur-xl">
      {/* glow orbs */}
      <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-vapor/20 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-1/4 h-96 w-96 rounded-full bg-aqua/15 blur-[130px]" />

      <div className="glass relative w-full max-w-md rounded-3xl p-8 text-center md:p-10">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-vapor/30 bg-gradient-to-br from-vapor/25 to-aqua/15 font-display text-3xl font-bold text-gradient">
          18+
        </div>

        {!denied ? (
          <>
            <h1 className="font-display text-2xl font-bold text-mist md:text-3xl">
              Вам есть <span className="text-gradient">18 лет?</span>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-ash md:text-base">
              Этот сайт содержит информацию об устройствах и жидкостях для вейпинга,
              предназначенную только для совершеннолетних аудиторий.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <button
                onClick={onVerify}
                className="glow-violet w-full rounded-xl bg-gradient-to-r from-vapor to-aqua px-6 py-3.5 font-body text-sm font-bold uppercase tracking-widest text-void transition-transform duration-300 hover:scale-[1.03] active:scale-100"
              >
                Да, мне 18 или больше
              </button>
              <button
                onClick={() => setDenied(true)}
                className="w-full rounded-xl border border-fog px-6 py-3.5 font-body text-sm font-bold uppercase tracking-widest text-ash transition-colors duration-300 hover:border-ash/50 hover:text-mist"
              >
                Нет, мне меньше 18
              </button>
            </div>
            <p className="mt-6 text-[11px] leading-relaxed text-ash/60">
              Подтверждая возраст, вы соглашаетесь с информационным характером материалов.
              Сайт не рекламирует табачную продукцию и не является медицинской рекомендацией.
            </p>
          </>
        ) : (
          <>
            <h1 className="font-display text-2xl font-bold text-mist md:text-3xl">Доступ ограничен</h1>
            <p className="mt-4 text-sm leading-relaxed text-ash md:text-base">
              Контент о никотинсодержащей продукции доступен только совершеннолетним.
              Спасибо за честность.
            </p>
            <div className="mt-8 rounded-xl border border-aqua/20 bg-aqua/5 px-5 py-4 text-xs leading-relaxed text-ash">
              Если вам меньше 18 — никотин формирует зависимость и вредит развивающемуся
              мозгу. Начинать не стоит.
            </div>
          </>
        )}
      </div>
    </div>
  );
}
