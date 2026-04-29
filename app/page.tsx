"use client";

import { useRef } from "react";
import Navbar from "@/components/Navbar";
import HeroCanvas from "@/components/HeroCanvas";
import TextOverlays from "@/components/TextOverlays";
import TravelingBottle from "@/components/TravelingBottle";
import PostSequenceContent from "@/components/PostSequenceContent";
import { RevealText, GradientScrollReveal } from "@/components/RevealText";
import MagneticButton from "@/components/MagneticButton";

export default function Home() {
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <main className="relative bg-transparent text-creamWhite">
      <Navbar />
      
      {/* 
        The Scrollytelling Sequence.
        HeroCanvas takes up 600vh to allow plenty of scrolling space.
      */}
      <HeroCanvas />
      <TextOverlays />
      {/* Wrapping all content after the canvas so the bee can track its exact height on mobile vs desktop */}
      <TravelingBottle />

      {/* Static content that appears after the canvas sequence */}
      <PostSequenceContent />

      {/* Final CTA Section */}
      <section className="relative w-full min-h-screen flex flex-col items-center justify-center bg-transparent z-10 overflow-hidden">
        <div className="flex flex-col items-center justify-center w-full z-30 max-w-4xl px-6 gap-[20vh]">
          <div className="text-center">
            <div className="text-5xl md:text-7xl font-bebas mb-4">
              <GradientScrollReveal text="Experience Premium Nutrition Daily" className="drop-shadow-lg" />
            </div>
            <div className="text-xl md:text-2xl mt-4 md:mt-8">
              <RevealText text="Kaljo Nest Nuts in Honey — A Perfect Blend of Taste and Health." className="text-roastedAlmond" delay={0.3} />
            </div>
          </div>

          <div className="z-30">
            <MagneticButton className="px-12 py-5 bg-honeyGold text-darkEspresso font-bold uppercase tracking-widest text-xl rounded-full shadow-2xl hover:shadow-[0_0_40px_rgba(212,160,23,0.8)] transition-shadow duration-300">
              Buy Now
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Massive Editorial Footer */}
      <footer className="relative z-10 bg-[#0A0604] text-roastedAlmond pt-32 pb-12 px-6 overflow-hidden border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-16 relative z-10">
          <div className="flex flex-col gap-8 max-w-sm">
            <h4 className="text-3xl font-bebas text-honeyGold tracking-widest drop-shadow-md">Taste The Purity</h4>
            <p className="text-sm opacity-80 leading-relaxed">Kaljo Nest delivers 100% raw, organic honey infused with premium, hand-selected dry fruits. The ultimate fusion of luxury, taste, and daily nutrition.</p>
          </div>
          <div className="flex flex-col gap-5 text-sm md:text-base tracking-widest uppercase">
            <a href="#" className="hover:text-honeyGold transition-colors w-max relative group cursor-none">
              WhatsApp
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-honeyGold transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="hover:text-honeyGold transition-colors w-max relative group cursor-none">
              Instagram
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-honeyGold transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="hover:text-honeyGold transition-colors w-max relative group cursor-none">
              Privacy Policy
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-honeyGold transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="hover:text-honeyGold transition-colors w-max relative group cursor-none">
              Terms & Conditions
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-honeyGold transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>
        </div>
        
        {/* Massive Typography */}
        <div className="w-full relative z-0 flex items-center justify-center overflow-hidden pointer-events-none mt-16 mb-4">
          <h1 className="text-[16vw] leading-none font-bebas text-white/10 whitespace-nowrap tracking-tighter select-none pointer-events-none">
            KALJO NEST
          </h1>
        </div>
        
        <div className="text-center text-xs tracking-widest opacity-40 uppercase border-t border-white/5 pt-8 relative z-10">
          © {new Date().getFullYear()} KALJO NEST. Crafted for Premium Health.
        </div>
      </footer>
    </main>
  );
}
