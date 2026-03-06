import { motion } from "framer-motion";
import portfoliohero from "../assets/portfolio-hero.jpg";

export default function PortfolioHero() {
  return (
    <section className="relative w-full h-[60vh] flex items-center justify-center overflow-hidden px-4 pt-10">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={portfoliohero}
          alt="Prospex Portfolio"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60 " />
      </div>

      {/* Hero Text */}
      <div className="relative z-10 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-inter font-light text-6xl md:text-8xl text-emerald-100/90"
        >
          Portfolio
        </motion.h1>
      </div>
    </section>
  );
}
