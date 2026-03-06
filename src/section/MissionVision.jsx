import { motion } from "framer-motion";
import { Target, Eye } from "lucide-react"; // Import relevant icons
import missionImg from "../assets/mission.png";
import visionImg from "../assets/vision.png";

export function MissionVision() {
  const luxuryEase = [0.22, 1, 0.36, 1];

  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* items-stretch ensures Column 1 and Column 2 are always the same height */}
        <div className="flex flex-col lg:flex-row gap-12 items-stretch">
          {/* Column 1: Mission Image (Left) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: luxuryEase }}
            className="w-full lg:w-1/3"
          >
            <div className="h-full w-full">
              <img
                src={missionImg}
                alt="Mission Abstract"
                className="w-full h-full object-cover rounded-[1.5rem] shadow-lg"
              />
            </div>
          </motion.div>

          {/* Right Area: Content Column */}
          <div className="w-full lg:w-2/3 flex flex-col justify-between gap-12">
            {/* Top row: Mission & Vision Text side-by-side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Mission Text */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: luxuryEase, delay: 0.2 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-50 rounded-lg">
                    <Target size={20} className="text-[#06644E]" />
                  </div>
                  <h4 className="text-[#06644E] font-inter font-bold uppercase tracking-widest text-sm">
                    Mission
                  </h4>
                </div>
                <p className="font-inter text-gray-600 leading-relaxed text-lg">
                  To empower businesses by creating digital solutions that
                  improve visibility, credibility, and growth while setting a
                  new standard for digital excellence.
                </p>
              </motion.div>

              {/* Vision Text */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: luxuryEase, delay: 0.4 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-50 rounded-lg">
                    <Eye size={20} className="text-[#06644E]" />
                  </div>
                  <h4 className="text-[#06644E] font-inter font-bold uppercase tracking-widest text-sm">
                    Vision
                  </h4>
                </div>
                <p className="font-inter text-gray-600 leading-relaxed text-lg">
                  To be a leading digital solutions company recognized for
                  innovation, integrity, and impact across industries.
                </p>
              </motion.div>
            </div>

            {/* Bottom row: Stretched Vision Image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: luxuryEase, delay: 0.6 }}
              className="flex-grow"
            >
              <img
                src={visionImg}
                alt="Vision Working"
                className="w-full h-full min-h-[280px] object-cover rounded-[1.5rem] shadow-lg"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
