"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from "framer-motion";

type MotionRevealProps = { children: ReactNode; className?: string };

export function MotionReveal({ children, className }: MotionRevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

const staggerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

type StaggerGroupProps = { children: ReactNode; className?: string };

export function StaggerGroup({ children, className }: StaggerGroupProps) {
  return (
    <motion.div
      className={className}
      variants={staggerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
    >
      {children}
    </motion.div>
  );
}

type StaggerItemProps = HTMLMotionProps<"div"> & { children: ReactNode };

export function StaggerItem({ children, ...props }: StaggerItemProps) {
  return <motion.div variants={itemVariants} {...props}>{children}</motion.div>;
}

type AnimatedCounterProps = {
  value: number;
  suffix?: string;
  decimals?: number;
};

export function AnimatedCounter({ value, suffix = "", decimals = 0 }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.65 });
  const count = useMotionValue(0);
  const spring = useSpring(count, { stiffness: 70, damping: 24, mass: 0.8 });
  const formatted = useTransform(spring, (latest) =>
    latest.toLocaleString("en-IN", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }),
  );

  useEffect(() => {
    if (inView) {
      animate(count, value, { duration: 1.65, ease: [0.16, 1, 0.3, 1] });
    }
  }, [count, inView, value]);

  return (
    <motion.span ref={ref} initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : { opacity: 0 }} transition={{ duration: 0.25 }}>
      <motion.span>{formatted}</motion.span>{suffix}
    </motion.span>
  );
}

type MagneticLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  delay?: number;
};

export function MagneticLink({
  href,
  className,
  children,
  delay = 0,
}: MagneticLinkProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 18, mass: 0.25 });
  const springY = useSpring(y, { stiffness: 180, damping: 18, mass: 0.25 });

  return (
    <motion.a
      href={href}
      className={className}
      style={{ x: springX, y: springY }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.55 }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) * 0.12);
        y.set((event.clientY - rect.top - rect.height / 2) * 0.12);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.a>
  );
}
