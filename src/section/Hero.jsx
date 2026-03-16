import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Typewriter from "typewriter-effect"; // Import typewriter
import face1 from "../assets/hero/face1.png";
import face2 from "../assets/hero/face2.png";
import face3 from "../assets/hero/face3.png";
import face4 from "../assets/hero/face4.png";
import face5 from "../assets/hero/face5.png";
import face6 from "../assets/hero/face6.png";
import face7 from "../assets/hero/face7.png";
import plus from "../assets/hero/plus.png";
import abstract1 from "../assets/hero/abstract1.png";
import abstract2 from "../assets/hero/abstract2.png";
import {
  heroText,
  heroImageContainer,
  heroImageItem,
} from "../animations/heroVariants";
import HeroButton from "../components/HeroButton";

export default function Hero() {
  return (
    <section className="relative w-full pt-40 pb-20 px-6 lg:px-12 bg-hero-gradient overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* LEFT CONTENT */}
        <motion.div
          variants={heroText}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Main Title with Typewriter and Casko Font */}
          <h1 className="text-5xl lg:text-5xl font-inter font-black leading-tight tracking-tight text-[#1B2845] min-h-[120px] lg:min-h-[150px]">
            <Typewriter
              options={{
                strings: [
                  "$2M+ in Grants Secured. Next Could Be You.",
                  "Modern Apps, Engineered for Growth.",
                  "Brand Identities That Command Attention.",
                  "We Build the Digital Infrastructure Businesses Scale On.",
                ],
                autoStart: true,
                loop: true,
                delay: 80,
                deleteSpeed: 50,
                wrapperClassName:
                  "bg-linear-to-r from-[#06644E] via-[#2D3A5F] to-[#06644E] bg-clip-text text-transparent",
                cursorClassName: "text-emerald-600 opacity-50",
              }}
            />
          </h1>

          <p className="text-lg sm:text-lg text-gray-600 max-w-xl font-edu leading-relaxed tracking-wide">
            The leading digital solutions company setting the standard for
            modern businesses through high-end design and engineering.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <HeroButton />
            <Link
              to="/contact"
              className="border border-gray-300 hover:border-gray-400 text-gray-700 px-6 py-3 rounded-lg text-lg font-medium"
            >
              Get a Quote
            </Link>
            ;
          </div>

          {/* Social Proof Section */}
          <div className="flex items-center gap-4 pt-6 border-t border-gray-100 w-fit">
            <div className="flex -space-x-3">
              {[face3, face4, face5, face6, face7, plus].map((img, i) => (
                <img
                  key={i}
                  src={img}
                  className="w-10 h-10 rounded-full border-2 border-white shadow-sm object-cover"
                  alt="user"
                />
              ))}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-gray-900">
                3k+ Trusted Clients
              </span>
              <span className="text-xs text-gray-500 uppercase tracking-widest font-inter">
                Global Reach
              </span>
            </div>
          </div>
        </motion.div>

        {/* RIGHT IMAGE GRID */}

        <motion.div
          variants={heroImageContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 gap-4"
        >
          <div className="flex flex-col gap-6">
            <motion.div
              variants={heroImageItem}
              className="rounded-2xl overflow-hidden bg-gray-100"
            >
              <img src={face1} className="w-full h-full object-cover" />
            </motion.div>

            <motion.div
              variants={heroImageItem}
              className="rounded-2xl overflow-hidden"
            >
              <img src={abstract1} className="w-full h-2xl object-cover" />
            </motion.div>
          </div>

          <div className="flex flex-col gap-6">
            <motion.div
              variants={heroImageItem}
              className="rounded-2xl overflow-hidden "
            >
              <img src={abstract2} className="w-full h-2xl object-cover" />
            </motion.div>

            <motion.div
              variants={heroImageItem}
              className="rounded-2xl overflow-hidden bg-orange-500"
            >
              <img src={face2} className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
