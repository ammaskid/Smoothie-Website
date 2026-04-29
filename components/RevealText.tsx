"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

// Variant 1: Words sliding up from mask (Cinematic spring reveal)
export function RevealText({ text, className = "", delay = 0 }: { text: string; className?: string, delay?: number }) {
  const words = text.split(" ");
  
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: delay }
    }
  };
  
  const child = {
    visible: {
      opacity: 1,
      y: 0,
      rotate: 0,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 100
      }
    },
    hidden: {
      opacity: 0,
      y: "100%",
      rotate: 5,
    }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className={`flex flex-wrap justify-center ${className}`}
    >
      {words.map((word, index) => (
        <span key={index} className="overflow-hidden inline-flex mr-[0.25em] pb-[0.1em]">
          <motion.span variants={child} className="inline-block origin-bottom-left">
            {word}
          </motion.span>
        </span>
      ))}
    </motion.div>
  );
}

// Variant 2: Apple-style scroll-driven gradient reveal
export function GradientScrollReveal({ text, className = "" }: { text: string; className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 40%"]
  });

  // Reveal text from left to right as you scroll
  const clipPath = useTransform(scrollYProgress, [0, 1], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);

  return (
    <div ref={containerRef} className={`relative inline-block ${className}`}>
      {/* Base Dim Text */}
      <span className="opacity-10">{text}</span>
      
      {/* Revealed Gradient Text */}
      <motion.span 
        style={{ clipPath, WebkitClipPath: clipPath }}
        className="absolute top-0 left-0 bg-gradient-to-r from-honeyGold via-yellow-200 to-honeyGold bg-clip-text text-transparent w-full drop-shadow-[0_0_15px_rgba(212,160,23,0.3)] whitespace-nowrap overflow-visible"
      >
        {text}
      </motion.span>
    </div>
  );
}
