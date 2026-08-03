import { motion } from "framer-motion";
import about from "../assets/about.jpg";

export function AboutStory() {
  // Luxury easing curve for a smooth, deliberate feel
  const luxuryEase = [0.22, 1, 0.36, 1];

  return (
    <section className="w-full py-20 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Text Content - Glides in from the left */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
              duration: 1.5, // Slower for elegance
              ease: luxuryEase,
            }}
            className="w-full lg:w-1/2 space-y-8"
          >
            <span className="text-[#06644E] font-inter font-bold uppercase tracking-[0.2em] text-xs md:text-sm">
              About Us
            </span>
            <h2 className="font-inter text-lg md:text-xl text-gray-800 font-semibold leading-tight tracking-tight">
              Prospex Digtas was founded with one mission. To become the face of
              digitals while helping businesses operate at a global standard.
            </h2>

            <div className="pl-6 border-l-4 border-[#06644E]">
              <p className="font-inter text-gray-500 text-md  leading-relaxed">
                We believe every business deserves a strong digital presence
                regardless of size or industry. Our team combines creativity,
                technology, and strategic thinking to build digital solutions
                that deliver real value.
              </p>
            </div>

            <button className="bg-[#06644E] text-white px-10 py-4 rounded-[10px] flex items-center gap-3 hover:bg-[#055340] transition-all group shadow-lg hover:shadow-emerald-900/20">
              <a href="https://book.prospexdigitas.com/">
                <span className="font-inter font-medium">Book a Free Call</span>
              </a>
              <span className="group-hover:translate-x-2 transition-transform duration-500 ease-out">
                →
              </span>
            </button>
          </motion.div>

          {/* Image Column - Glides in from the right */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
              duration: 1.5,
              ease: luxuryEase,
              delay: 0.2, // Subtle stagger after text
            }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative rounded-[5px] md:rounded-[1rem] overflow-hidden shadow-xl">
              <img
                src={about}
                alt="Digital Presence"
                className="w-full aspect-square object-cover"
              />
            </div>

            {/* Vertical Experience Badge - Animated reveal */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 1.2, // Waits for the main image to settle
                duration: 1,
                ease: luxuryEase,
              }}
              className="absolute top-12 -left-4 md:-left-8 bg-[#06644E] text-white py-8 px-4 rounded-sm shadow-xl z-10"
            >
              <p className="whitespace-nowrap font-inter font-medium text-xs md:text-sm tracking-[0.3em] uppercase [writing-mode:vertical-lr] rotate-180">
                10+ Years of Experience
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
