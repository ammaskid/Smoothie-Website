"use client";

import { motion } from "framer-motion";
import { productData } from "../data/product";
import { RevealText, GradientScrollReveal } from "./RevealText";
import { MagneticCard } from "./MagneticCard";

export default function PostSequenceContent() {
  const { postSequenceSections, detailedIngredients, healthBenefits, features } = productData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <div className="relative bg-transparent z-10 w-full overflow-hidden text-creamWhite">
      <div className="max-w-7xl mx-auto px-6 py-24 space-y-48">
        
        {/* Section 1: Premium Ingredient Blend */}
        <section>
          <div className="text-center mb-6 font-bebas text-3xl md:text-6xl tracking-wider px-2">
            <GradientScrollReveal text={postSequenceSections[0]} />
          </div>
          <div className="text-center mb-20 max-w-4xl mx-auto">
             <RevealText text="Kaljo Nest's Nuts in Honey is the Perfect Harmony of Sweet & Crunchy. 100% Raw Organic Honey infused with hand-selected, premium dry fruits, creating an unparalleled sensory and nutritional experience." className="text-roastedAlmond/80 text-xl md:text-2xl" delay={0.2} />
          </div>
          
          <motion.div 
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            {detailedIngredients.map((item, i) => (
              <motion.div key={item.name} variants={cardVariants}>
                <MagneticCard className="bg-white/5 backdrop-blur-md p-8 md:p-10 shadow-sm border border-white/10 hover:border-honeyGold/60 hover:bg-white/10 hover:shadow-[0_0_40px_rgba(212,160,23,0.3)] transition-all duration-300 cursor-none h-full flex flex-col">
                  <h3 className="text-3xl md:text-4xl font-bebas tracking-wide mb-3 group-hover/magnetic:text-honeyGold transition-colors text-creamWhite drop-shadow-md">{item.name}</h3>
                  <p className="text-md md:text-lg text-honeyGold/90 italic mb-8 drop-shadow-sm">"{item.taste}"</p>
                  <ul className="space-y-3 mt-auto">
                    {item.benefits.map((benefit, j) => (
                      <li key={j} className="flex items-start gap-3 group/item">
                        <span className="text-honeyGold text-sm mt-[0.3rem] group-hover/item:scale-125 transition-transform duration-300">✦</span>
                        <span className="text-creamWhite/90 text-sm md:text-base group-hover/item:text-white transition-colors">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </MagneticCard>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Section 2: Health Benefits */}
        <section>
          <div className="text-center mb-16 font-bebas text-4xl md:text-6xl tracking-wider">
             <RevealText text={postSequenceSections[1]} className="text-honeyGold drop-shadow-lg" />
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            {healthBenefits.map((benefit, i) => (
              <motion.div
                key={benefit}
                variants={cardVariants}
                whileHover={{ scale: 1.03, x: 10 }}
                className="flex items-center gap-4 p-6 bg-white/5 backdrop-blur-sm rounded-xl hover:bg-white/10 transition-colors border border-white/5 hover:border-honeyGold/40 hover:shadow-[0_0_30px_rgba(212,160,23,0.15)] cursor-none"
              >
                <div className="w-12 h-12 rounded-full bg-honeyGold/10 flex items-center justify-center shrink-0 border border-honeyGold/40 group-hover:bg-honeyGold/30 transition-colors">
                  <span className="text-honeyGold font-bold text-xl">✓</span>
                </div>
                <h3 className="text-lg font-bold text-creamWhite">{benefit}</h3>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Section 3: Why Choose KALJO NEST */}
        <section>
          <div className="text-center mb-16 font-bebas text-4xl md:text-6xl tracking-wider">
             <GradientScrollReveal text={postSequenceSections[2]} />
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            {features.map((feature, i) => (
              <motion.div key={feature} variants={cardVariants}>
                <MagneticCard className="text-center p-8 bg-gradient-to-b from-white/5 to-transparent border border-white/10 hover:border-honeyGold/40 transition-all duration-300 hover:shadow-[0_20px_40px_rgba(212,160,23,0.2)] cursor-none h-full">
                  <motion.div 
                    className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-black/50 border border-honeyGold/20 flex items-center justify-center rotate-3 group-hover/magnetic:rotate-12 group-hover/magnetic:scale-110 transition-transform duration-300 shadow-[0_0_20px_rgba(212,160,23,0.2)] group-hover/magnetic:shadow-[0_0_30px_rgba(212,160,23,0.5)]"
                  >
                    <span className="text-honeyGold font-bold text-2xl">✦</span>
                  </motion.div>
                  <h3 className="text-2xl font-bebas tracking-wide mb-4 text-honeyGold">{feature}</h3>
                </MagneticCard>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Section 4: Founder's Note */}
        <section className="pt-12">
          <div className="text-center mb-16 font-bebas text-4xl md:text-6xl tracking-wider">
             <GradientScrollReveal text="Founder's Note" />
          </div>

          <motion.div 
            className="flex flex-col md:flex-row items-center gap-12 bg-gradient-to-b from-white/5 to-transparent backdrop-blur-md p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl max-w-5xl mx-auto hover:border-honeyGold/30 transition-colors duration-500"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div variants={cardVariants} className="w-48 h-48 md:w-64 md:h-64 shrink-0 rounded-full overflow-hidden border-2 border-honeyGold/50 shadow-[0_0_30px_rgba(212,160,23,0.3)]">
              <img 
                src="/images/founder.jpg" 
                alt="Michael Jeese - Founder of Kaljo Nest" 
                className="w-full h-full object-cover" 
                onError={(e) => {
                  // Fallback in case user hasn't named the image correctly yet
                  (e.target as HTMLImageElement).src = "https://via.placeholder.com/400x400/0A0604/D4A017?text=Founder";
                }}
              />
            </motion.div>
            
            <motion.div variants={cardVariants} className="flex flex-col space-y-6 text-center md:text-left">
              <div>
                <h3 className="text-4xl font-bebas text-honeyGold tracking-wide drop-shadow-md">Michael Jeese</h3>
                <p className="text-sm tracking-[0.3em] text-roastedAlmond/60 uppercase mt-1">Founder, Kaljo Nest</p>
              </div>
              
              <div className="space-y-4 text-creamWhite/90 italic leading-relaxed text-lg md:text-xl font-light">
                <p>"At Kaljo Nest, we believe quality is not a choice — it’s a responsibility. Every product we offer is carefully selected to ensure purity, freshness, and the finest standards.</p>
                <p>Our mission is simple: to deliver trusted, premium dry fruits and nuts that bring health, taste, and confidence to every home.</p>
                <p>Thank you for choosing Kaljo Nest."</p>
              </div>
            </motion.div>
          </motion.div>
        </section>

      </div>
    </div>
  );
}
