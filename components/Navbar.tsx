"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-4 flex justify-between items-center bg-transparent"
    >
      <div className="text-2xl md:text-3xl font-bebas tracking-wider text-honeyGold drop-shadow-md">
        KALJO NEST
      </div>
      
      <button className="px-6 py-2 bg-white text-deepBrown font-bold uppercase tracking-wide text-sm md:text-base rounded-full shadow-lg hover:shadow-[0_0_20px_rgba(212,160,23,0.6)] transition-all duration-300">
        Buy Now
      </button>
    </motion.nav>
  );
}
