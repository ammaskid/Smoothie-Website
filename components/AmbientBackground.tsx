"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function AmbientBackground() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#0A0604]">
      {/* Background grain noise for texture */}
      <div 
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay" 
        style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }}
      />

      {/* Honey Gold Glow */}
      <motion.div
        animate={{
          x: ["0%", "20%", "-10%", "0%"],
          y: ["0%", "-20%", "10%", "0%"],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-honeyGold/10 blur-[120px]"
      />

      {/* Ultra Premium Blue Glow */}
      <motion.div
        animate={{
          x: ["0%", "-25%", "15%", "0%"],
          y: ["0%", "25%", "-15%", "0%"],
          scale: [1, 1.3, 0.8, 1],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-10%] right-[-10%] w-[70vw] h-[70vw] rounded-full bg-blue-600/10 blur-[140px]"
      />

      {/* Floating Particles (Pollen/Dust) */}
      {mounted && Array.from({ length: 25 }).map((_, i) => {
        const size = Math.random() * 3 + 1;
        const initialX = Math.random() * 100;
        const initialY = Math.random() * 100;
        const duration = Math.random() * 30 + 20;

        return (
          <motion.div
            key={i}
            initial={{ x: `${initialX}vw`, y: `${initialY}vh`, opacity: 0 }}
            animate={{
              y: [`${initialY}vh`, `${initialY - 30}vh`],
              x: [`${initialX}vw`, `${initialX + (Math.random() * 10 - 5)}vw`],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: duration,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 10
            }}
            style={{ width: size, height: size }}
            className="absolute bg-honeyGold rounded-full blur-[1px]"
          />
        );
      })}
    </div>
  );
}
