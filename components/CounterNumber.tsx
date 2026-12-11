"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type CounterNumberProps = {
  value: number;
  suffix?: string;
  decimals?: number;
  className?: string;
};

function formatValue(value: number, decimals: number) {
  return value.toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * The server-rendered text is always the final value. GSAP only takes control
 * after hydration and animates the visual value from zero when it enters view.
 */
export default function CounterNumber({
  value,
  suffix = "",
  decimals = 0,
  className,
}: CounterNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const context = gsap.context(() => {
      const state = { value };

      gsap.from(state, {
        value: 0,
        duration: 1.8,
        immediateRender: false,
        ease: "power3.out",
        snap: { value: decimals === 0 ? 1 : 0.1 },
        scrollTrigger: {
          trigger: element,
          start: "top 84%",
          once: true,
        },
        onUpdate: () => {
          element.textContent = formatValue(state.value, decimals) + suffix;
        },
      });
    }, element);

    return () => context.revert();
  }, [decimals, suffix, value]);

  return (
    <span ref={ref} className={className} data-counter-target={value}>
      {formatValue(value, decimals)}{suffix}
    </span>
  );
}
