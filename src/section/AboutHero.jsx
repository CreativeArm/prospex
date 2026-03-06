import { motion } from "framer-motion";
import aboutus from "../assets/aboutus.jpg";

export default function AboutHero() {
  return (
    <section className="relative w-full h-[60vh] flex items-center justify-center overflow-hidden px-4 pt-10">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={aboutus}
          alt="Prospex Workspace"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px]" />
      </div>

      {/* Hero Text */}
      <div className="relative z-10 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-inter font-light text-6xl md:text-8xl text-emerald-200/90"
        >
          About Us
        </motion.h1>
      </div>
    </section>
  );
}
