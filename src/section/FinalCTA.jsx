import { motion } from "framer-motion";
import ctaBg from "../assets/cta.jpg"; // The image of people shaking hands/talking

export default function FinalCTA() {
  const luxuryEase = [0.22, 1, 0.36, 1];

  return (
    <section className="relative w-full py-24 md:py-32 overflow-hidden flex items-center justify-center">
      {/* Background with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={ctaBg}
          alt="Collaboration"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: luxuryEase }}
          className="font-inter text-3xl md:text-5xl lg:text-6xl text-white font-semibold leading-tight"
        >
          Transforming local potential into a global digital standard.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: luxuryEase, delay: 0.3 }}
          className="text-gray-300 text-lg md:text-xl font-inter max-w-2xl mx-auto"
        >
          Partner with Prospex Digitas to build a brand that resonates across
          borders.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: luxuryEase, delay: 0.6 }}
        >
          <a href="https://book.prospexdigitas.com/">
            <button className="bg-[#06644E] text-white px-10 py-4 rounded-full font-inter font-medium text-lg hover:bg-[#055340] transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-emerald-900/40">
              Let's Start Your Project
            </button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
