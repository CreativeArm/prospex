import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Serhiy Hipskyy",
    role: "CEO Universal",
    image: "https://i.pravatar.cc/150?u=serhiy",
    content:
      "On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and.",
    stars: 5,
  },
  {
    id: 2,
    name: "Justus Menke",
    role: "CEO Eronaman",
    image: "https://i.pravatar.cc/150?u=justus",
    content:
      "Cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus.",
    stars: 5,
  },
  {
    id: 3,
    name: "Britain Eriksen",
    role: "CEO Universal",
    image: "https://i.pravatar.cc/150?u=britain",
    content:
      "Accusamus et iusto odi ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores.",
    stars: 5,
  },
  // We duplicate the items in the JSX below to create the seamless loop
];

export default function TestimonialSlider() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-16 text-center">
        <span className="text-[#06644E]  font-edu sm:text-2xl text-md">
          Testimonials
        </span>
        <h2 className="text-4xl md:text-5xl font-inter font-semibold text-[#4e4e4e] mt-4">
          What Our Happy <br /> Users Say
        </h2>
      </div>

      {/* The Infinite Slider Container */}
      <div className="flex overflow-hidden relative">
        <motion.div
          className="flex gap-8 px-4"
          animate={{
            x: [0, -1200], // Adjust this number based on card width + gap
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30, // Higher number = slower, smoother speed
              ease: "linear",
            },
          }}
          // Pause animation on hover for readability
          whileHover={{ animationPlayState: "paused" }}
        >
          {/* We render the list twice to create the infinite loop effect */}
          {[...testimonials, ...testimonials].map((t, index) => (
            <TestimonialCard key={`${t.id}-${index}`} t={t} />
          ))}
        </motion.div>

        {/* Optional: Soft Gradient Fade on Edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />
      </div>
    </section>
  );
}

function TestimonialCard({ t }) {
  return (
    <div className="relative w-[350px] md:w-[400px] shrink-0 my-10 group">
      {/* Floating Quote Icon */}
      <div className="absolute -top-6 left-8 z-10">
        <div className="bg-[#06644E] w-12 h-12 rounded-full flex items-center justify-center shadow-lg shadow-indigo-200">
          <span className="text-white text-5xl text-center font-arial ">“</span>
        </div>
      </div>

      {/* Card Content */}
      <div className="bg-white border border-gray-100 rounded-2xl p-8 pt-12 shadow-[0_15px_50px_-15px_rgba(0,0,0,0.05)] transition-all duration-500 group-hover:border-indigo-100">
        <div className="flex gap-1 mb-4">
          {[...Array(t.stars)].map((_, i) => (
            <Star
              key={i}
              size={16}
              className="fill-orange-400 text-orange-400"
            />
          ))}
        </div>

        <p className="text-gray-500 font-inter leading-relaxed mb-8 italic">
          "{t.content}"
        </p>

        <div className="flex items-center gap-4 border-t border-gray-50 pt-6">
          <img
            src={t.image}
            alt={t.name}
            className="w-12 h-12 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
          />
          <div>
            <h4 className="font-bold text-gray-900 text-sm">{t.name}</h4>
            <p className="text-gray-400 text-xs">{t.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
