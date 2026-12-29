"use client";

import type React from "react";
import { motion } from "motion/react";

export interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  blur?: boolean;
  inView?: boolean;
  once?: boolean;
  as?: "div" | "span" | "p" | "li" | "h1" | "h2" | "h3" | "section" | "article" | "ul";
}

export function Reveal({
  children,
  className,
  delay = 0.14,
  duration = 1.05,
  y = 32,
  blur = true,
  inView = true,
  once = true,
  as = "div",
}: RevealProps) {
  const MotionTag = motion[as] as typeof motion.div;

  const initial = blur
    ? { opacity: 0, y, filter: "blur(12px)" }
    : { opacity: 0, y };

  const target = blur
    ? { opacity: 1, y: 0, filter: "blur(0px)" }
    : { opacity: 1, y: 0 };

  return (
    <MotionTag
      initial={initial}
      animate={inView ? undefined : target}
      whileInView={inView ? target : undefined}
      viewport={inView ? { once, amount: 0.32, margin: "0px 0px -10% 0px" } : undefined}
      transition={{
        duration,
        delay,
        ease: [0.2, 0.7, 0.2, 1],
      }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
