import { motion } from "framer-motion";
import { Link } from "react-router-dom";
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
import { Import } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full pt-50 pb-20 px-6 lg:px-12 bg-hero-gradient">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* LEFT CONTENT */}
        <motion.div
          variants={heroText}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <h1
            className="text-5xl lg:text-8xl font-semibold leading-tight text-gray-800 font-metamorphous  bg-linear-to-r from-[#06644E] via-[#2D3A5F] to-[#06644E] 
               bg-clip-text text-transparent"
          >
            PROSPEX <br /> DIGITAS
          </h1>

          <p className="text-lg sm:text-2xl text-gray-600 max-w-xl font-edu">
            The leading digital solutions company setting the standard <br />{" "}
            for modern businesses.
          </p>

          <div className="flex items-center gap-4 pt-2">
            <HeroButton />

            <Link
              to="/contact"
              className="border border-gray-300 hover:border-gray-400 text-gray-700 px-6 py-3 rounded-lg text-lg font-medium"
            >
              Get a Quote
            </Link>
          </div>

          <div className="flex items-center gap-3 pt-4">
            <div className="flex -space-x-2">
              <img src={face3} className="w-8 h-8 rounded-full" />
              <img src={face4} className="w-8 h-8 rounded-full" />
              <img src={face5} className="w-8 h-8 rounded-full" />
              <img src={face6} className="w-8 h-8 rounded-full" />
              <img src={face7} className="w-8 h-8 rounded-full" />
              <img src={plus} className="w-8 h-8 rounded-full" />
            </div>
            <span className="text-sm text-gray-500">
              Trusted by over 3k clients
            </span>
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
