"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Top Scroll Progress Indicator Bar
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-[#B9613F] origin-left z-50 pointer-events-none"
      style={{ scaleX }}
    />
  );
}

/**
 * Smooth Fade & Slide Up on Scroll Viewport Enter
 */
interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  duration = 0.65,
  yOffset = 28,
  className = "",
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1], // Custom smooth cubic-bezier
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Stagger Children Animation Container on Scroll
 */
interface ScrollStaggerProps {
  children: React.ReactNode;
  staggerDelay?: number;
  className?: string;
}

export function ScrollStagger({
  children,
  staggerDelay = 0.08,
  className = "",
}: ScrollStaggerProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-50px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const itemVariants = {
    hidden: { opacity: 0, y: 22 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}

/**
 * Rotating Artisan Seal that Rotates with Scroll
 */
export function RotatingSeal() {
  const { scrollY } = useScroll();
  const rotate = useTransform(scrollY, [0, 2000], [0, 360]);

  return (
    <motion.div
      style={{ rotate }}
      className="w-24 h-24 rounded-full border-2 border-dashed border-[#B9613F]/50 flex items-center justify-center p-1.5 select-none"
    >
      <div className="w-full h-full rounded-full bg-[#B9613F]/10 border border-[#B9613F]/30 flex flex-col items-center justify-center text-center text-[#B9613F]">
        <span className="text-[8px] uppercase tracking-widest font-bold">हस्तकला</span>
        <span className="text-[7px] tracking-tight uppercase font-medium mt-0.5">ESTD 2026</span>
        <span className="text-[6px] tracking-widest font-bold uppercase mt-0.5">GI CERTIFIED</span>
      </div>
    </motion.div>
  );
}

/**
 * Running Marquee Ticker for Craft Heritage Mantras
 */
export function MarqueeTicker() {
  const phrases = [
    "100% VERIFIED GI CRAFT",
    "90% DIRECT ARTISAN PAYOUT",
    "NATURAL INDIGO & MADDER",
    "4000-YEAR HARAPPAN DHOKRA",
    "HANDSPUN DESI ORGANIC COTTON",
    "LEAD-FREE JAIPUR BLUE POTTERY",
    "ZERO POWERLOOM DUPLICATION",
    "INDIA POST INSURED DISPATCH",
  ];

  return (
    <div className="overflow-hidden whitespace-nowrap bg-[#4A3728] text-[#F6F0E6] py-2.5 border-y border-[#35261B] select-none text-[11px] font-sans tracking-[0.2em] uppercase">
      <motion.div
        animate={{ x: [0, -1200] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 28 }}
        className="inline-flex gap-8 items-center"
      >
        {phrases.concat(phrases).map((text, idx) => (
          <span key={idx} className="inline-flex items-center gap-6">
            <span className="font-medium text-[#FBF8F2]">{text}</span>
            <span className="text-[#B9613F] text-xs">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
