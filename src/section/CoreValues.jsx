import { motion } from "framer-motion";
import {
  ShieldCheck,
  Lightbulb,
  Users,
  Target,
  TrendingUp,
  Heart,
} from "lucide-react";

const values = [
  {
    title: "Clarity Over Complexity",
    description:
      "We simplify digital processes and communication, ensuring businesses move forward with confidence and clear direction.",
    icon: <ShieldCheck size={24} />,
    active: true,
  },
  {
    title: "Purpose Driven Design",
    description:
      "Every strategy, outline, and design element serves a defined goal that triggers growth and meaningful engagement.",
    icon: <Lightbulb size={24} />,
    active: false,
  },
  {
    title: "Partnership and Collaboration",
    description:
      "We work closely with our clients as trusted partners, building relationships based on transparency and shared success.",
    icon: <Users size={24} />,
    active: false,
  },
  {
    title: "Excellence in Execution",
    description:
      "We maintain high standards in quality, performance, and delivery, ensuring every project meets professional benchmarks.",
    icon: <Target size={24} />,
    active: false,
  },
  {
    title: "Growth With Intention",
    description:
      "We build sustainable digital solutions that scale alongside your brand and support long-term business expansion.",
    icon: <TrendingUp size={24} />,
    active: false,
  },
  {
    title: "Human Centered Approach",
    description:
      "We put people behind the brands, approaching every project with empathy, respect, and user-driven optimization.",
    icon: <Heart size={24} />,
    active: false,
  },
];

export function CoreValues() {
  const luxuryEase = [0.22, 1, 0.36, 1];

  return (
    <section className="w-full py-24 bg-white font-inter">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <h2 className="text-center font-edu text-4xl md:text-5xl text-gray-800 mb-20 font-medium">
          Our Core Values
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: luxuryEase, delay: i * 0.1 }}
              className={`p-10 rounded-[10px] border transition-all duration-700 flex flex-col ${
                value.active
                  ? "bg-[#06644E] border-[#06644E] text-white shadow-xl shadow-emerald-900/30 lg:scale-105 z-10"
                  : "bg-white border-gray-100 text-gray-800 hover:shadow-lg"
              }`}
            >
              {/* 1. Icon Container */}
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-colors duration-500 ${
                  value.active
                    ? "bg-white/10 text-white"
                    : "bg-emerald-50 text-[#06644E]"
                }`}
              >
                {value.icon}
              </div>

              {/* 2. Horizontal Line: BEFORE the title */}
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{
                  duration: 1.5,
                  delay: 0.4 + i * 0.1,
                  ease: luxuryEase,
                }}
                className={`h-[1.5px] mb-6 ${
                  value.active ? "bg-emerald-200/80" : "bg-[#06644E]/20"
                }`}
              />

              {/* 3. Title */}
              <h3 className="text-xl font-bold mb-4 font-inter tracking-tight">
                {value.title}
              </h3>

              {/* 4. Description */}
              <p
                className={`leading-relaxed text-sm md:text-base font-inter ${
                  value.active ? "text-emerald-50/90" : "text-gray-500"
                }`}
              >
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
