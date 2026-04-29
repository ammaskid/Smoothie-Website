"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { productData } from "../data/product";
import Image from "next/image";

export default function TravelingBottle() {
  const { scrollY } = useScroll();
  const [layout, setLayout] = useState({ vh: 1000, docHeight: 5000 });

  const prevLayout = useRef({ w: 0, docHeight: 0 });

  useEffect(() => {
    // Calculates the absolute physical dimensions of the page
    const updateLayout = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const currentDocHeight = document.body.scrollHeight;

      // Prevent glitching: Only update state if screen WIDTH changes (ignoring mobile address bar height changes)
      // or if document height changes significantly (e.g., new content loaded)
      if (
        w !== prevLayout.current.w ||
        Math.abs(currentDocHeight - prevLayout.current.docHeight) > 100
      ) {
        prevLayout.current = { w, docHeight: currentDocHeight };
        setLayout({
          vh: h,
          docHeight: currentDocHeight,
        });
      }
    };
    
    updateLayout();
    window.addEventListener("resize", updateLayout);
    
    // Reacts to layout shifts (like images loading or mobile stacks)
    const ro = new ResizeObserver(updateLayout);
    ro.observe(document.body);
    
    return () => {
      window.removeEventListener("resize", updateLayout);
      ro.disconnect();
    };
  }, []);

  const { vh, docHeight } = layout;

  // The maximum physical scroll distance of the webpage
  const maxScroll = Math.max(docHeight - vh, 1);

  // The HeroCanvas is EXACTLY 200vh tall.
  // The sticky sequence finishes exactly when we scroll 100vh.
  const canvasEndScroll = vh * 1.0;

  // 1. OPACITY: Cinematic entrance
  // We delay the entrance slightly so it doesn't "double" with the bee inside your video frames.
  // It now starts fading in right as the video sequence is finishing its transition.
  const opacity = useTransform(
    scrollY, 
    [canvasEndScroll, canvasEndScroll + vh * 0.4], 
    [0, 1]
  );

  // 2. MOVEMENT: Section-aware journey
  const p1 = canvasEndScroll; // Entrance
  const p2 = canvasEndScroll + vh * 1.5; // Section 1 (Ingredients) - Sweep Left
  const p25 = canvasEndScroll + vh * 2.2; // Zig-zag point
  const p3 = canvasEndScroll + vh * 3.0; // Section 2 (Health Benefits) - Sweep Right
  const p35 = canvasEndScroll + vh * 3.7; // Zig-zag point
  const p4 = canvasEndScroll + vh * 4.5; // Section 3 (Why Choose) - Sweep Left
  const p5 = maxScroll - vh * 0.8; // Final CTA area - Move to Center
  const p6 = maxScroll; // Absolute bottom
  
  const safePoints = [
    p1,
    Math.max(p1 + 1, p2),
    Math.max(p1 + 2, p25),
    Math.max(p1 + 3, p3),
    Math.max(p1 + 4, p35),
    Math.max(p1 + 5, p4),
    Math.max(p1 + 6, p5),
    Math.max(p1 + 7, p6)
  ];

  // Pattern: Center -> Left -> Right -> Right -> Left -> Left -> Center
  const x = useTransform(scrollY, safePoints, ["0vw", "-35vw", "20vw", "30vw", "-10vw", "-30vw", "0vw", "0vw"]);
  const rotate = useTransform(scrollY, safePoints, [0, -15, 5, 12, -5, -12, 0, 0]);
  
  const y = useTransform(
    scrollY,
    [safePoints[0], safePoints[4], safePoints[5]],
    ["0vh", "0vh", "-25vh"]
  );

  const scale = useTransform(
    scrollY,
    [safePoints[0], safePoints[4], safePoints[5]],
    [0.8, 1, 1.1] // Entrance animation scale
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-20 flex items-center justify-center">
      {/* Outer layer: Handles the large-scale scroll journey */}
      <motion.div
        style={{
          opacity,
          x,
          y,
          rotate,
          scale,
          willChange: "transform, opacity", // Hardware acceleration
        }}
        initial={false}
        className="relative w-full max-w-[150px] md:max-w-[400px] h-full max-h-[12vh] md:max-h-[30vh] flex items-center justify-center"
      >
        {/* Inner layer: Handles the autonomous "alive" flying jitter */}
        <motion.div
          animate={{
            y: [0, -20, 5, -15, 10, 0],
            x: [0, 15, -10, 12, -5, 0],
            rotate: [0, 5, -4, 3, -1, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ willChange: "transform" }} // Hardware acceleration
          className="w-full h-full flex items-center justify-center"
        >
          <Image
            src={productData.staticAssets.staticBottle}
            alt="Kaljo Nest Nuts in Honey"
            width={400}
            height={500}
            className="object-contain w-auto h-full max-h-[30vh] drop-shadow-2xl"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
