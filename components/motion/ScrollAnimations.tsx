"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Subtle Top Scroll Progress Line
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#B9613F] origin-left z-50 pointer-events-none"
      style={{ scaleX }}
    />
  );
}

/**
 * Light, Responsive Reveal on Viewport Entry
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
  duration = 0.45,
  yOffset = 14,
  className = "",
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Subtle Stagger Container
 */
interface ScrollStaggerProps {
  children: React.ReactNode;
  staggerDelay?: number;
  className?: string;
}

export function ScrollStagger({
  children,
  staggerDelay = 0.05,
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
      viewport={{ once: true, amount: 0.05 }}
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
    hidden: { opacity: 0, y: 12 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}

/**
 * Quiet Museum Craft Ribbon Ticker
 */
export function MarqueeTicker() {
  const phrases = [
    "Verified GI Craft Heritage",
    "90% Direct Artisan Settlement",
    "Natural Indigo & Madder Root",
    "Harappan Lost-Wax Dhokra",
    "Handspun Desi Organic Cotton",
    "Lead-Free Jaipur Quartz Pottery",
    "Zero Powerloom Replication",
    "Insured Pan-India Dispatch",
  ];

  return (
    <div className="overflow-hidden whitespace-nowrap bg-[#FBF8F2] text-[#4A3728] py-3 border-y border-[#E3D8C6] select-none text-[11px] font-sans tracking-[0.18em] uppercase">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 36 }}
        className="inline-flex gap-10 items-center"
      >
        {phrases.concat(phrases).map((text, idx) => (
          <span key={idx} className="inline-flex items-center gap-10">
            <span className="font-medium text-[#4A3728]/85">{text}</span>
            <span className="w-1 h-1 rounded-full bg-[#B9613F]" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
