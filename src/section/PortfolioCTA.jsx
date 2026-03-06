import { motion } from "framer-motion";

export function PortfolioCTA() {
  return (
    <section className="w-full py-24 bg-[#005D4A] text-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="max-w-3xl mx-auto space-y-8"
      >
        <h2 className="text-4xl md:text-6xl text-white font-inter font-semibold leading-tight">
          Ready to become our next success story?
        </h2>
        <p className="text-emerald-100/70 text-lg md:text-xl">
          Let's combine our expertise with your vision to create something
          extraordinary.
        </p>
        <button className="bg-white text-[#005D4A] px-10 py-4 rounded-full font-inter font-bold hover:bg-emerald-50 transition-all transform hover:scale-105 active:scale-95">
          Start Your Project
        </button>
      </motion.div>
    </section>
  );
}
