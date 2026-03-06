import { motion } from "framer-motion";
import serviceHero from "../assets/about.jpg";

export default function ServicesHero() {
  return (
    <section className="relative w-full h-[60vh] flex items-center justify-center overflow-hidden px-4 py-10">
      {/* Background with Cinematic Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={serviceHero}
          alt="Workspace"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
      </div>

      {/* Floating Navbar Simulation */}

      {/* Hero Content */}
      <div className="relative z-10 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-inter font-light text-6xl md:text-8xl text-emerald-200/90 tracking-tight"
        >
          Our Services
        </motion.h1>
      </div>
    </section>
  );
}
