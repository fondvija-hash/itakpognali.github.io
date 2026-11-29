import type { ReactNode } from "react";
import { useInView } from "../hooks/useInView";
import { cn } from "../utils/cn";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export default function Reveal({ children, delay = 0, className }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
        inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0",
        className
      )}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  kicker,
  title,
  text,
  align = "center",
}: {
  kicker: string;
  title: ReactNode;
  text?: string;
  align?: "center" | "left";
}) {
  return (
    <Reveal className={cn("mb-12 md:mb-16", align === "center" ? "text-center" : "text-left")}>
      <p className="mb-4 font-body text-[11px] font-bold uppercase tracking-[0.35em] text-aqua md:text-xs">
        {kicker}
      </p>
      <h2 className="font-display text-3xl font-bold leading-[1.15] text-mist md:text-5xl">{title}</h2>
      {text && (
        <p
          className={cn(
            "mt-5 max-w-2xl text-sm leading-relaxed text-ash md:text-base",
            align === "center" && "mx-auto"
          )}
        >
          {text}
        </p>
      )}
    </Reveal>
  );
}
