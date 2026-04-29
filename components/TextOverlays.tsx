"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { productData } from "../data/product";

export default function TextOverlays() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const texts = productData.storyTextOverlays;
  const sections = texts.length;

  return (
    <div ref={containerRef} className="absolute top-0 left-0 w-full h-[200vh] pointer-events-none z-10">
      <div className="sticky top-0 w-full h-screen flex items-center justify-center overflow-hidden">
        {texts.map((text, i) => {
          // Video plays over the full 200vh.
          // Text overlaps the video exactly as the frames are playing!
          const sectionLength = 1.0 / sections;
          const start = i * sectionLength + 0.05;
          const peak = start + (sectionLength * 0.4);
          const end = start + (sectionLength * 0.8);

          // Use useTransform to create opacity and scale values
          // eslint-disable-next-line react-hooks/rules-of-hooks
          const opacity = useTransform(
            scrollYProgress,
            [start, peak, end],
            [0, 1, 0]
          );

          // eslint-disable-next-line react-hooks/rules-of-hooks
          const scale = useTransform(
            scrollYProgress,
            [start, peak, end],
            [0.8, 1, 1.2]
          );

          return (
            <motion.h1
              key={i}
              style={{ opacity, scale }}
              className="absolute text-center font-bebas text-5xl sm:text-7xl md:text-9xl text-honeyGold drop-shadow-xl tracking-wide uppercase px-4 text-glow"
            >
              {text}
            </motion.h1>
          );
        })}
      </div>
    </div>
  );
}
