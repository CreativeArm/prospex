import { motion } from "framer-motion";
import {
  Headphones,
  BatteryCharging,
  Lightbulb,
  MessageSquare,
} from "lucide-react";

const reasons = [
  {
    icon: <Headphones className="w-6 h-6" />,
    title: "Strategy Driven Solutions, Not Guesswork",
  },
  {
    icon: <BatteryCharging className="w-6 h-6" />,
    title: "Designs That Communicate Trust And Professionalism",
  },
  {
    icon: <Lightbulb className="w-6 h-6" />,
    title: "Scalable Digital Systems For Long Term Growth",
  },
  {
    icon: <MessageSquare className="w-6 h-6" />,
    title: "Clear Communication And Structured Processes",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="w-full py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-edu text-lg sm:text-2xl text-[#06644E] block mb-2">
            Why Choose Prospex Digitas
          </span>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-start text-left group"
            >
              {/* Icon Circle */}
              <div className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center text-[#06644E] mb-8 group-hover:bg-[#06644E] group-hover:text-white transition-colors duration-300">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="font-inter text-xl lg:text-2xl text-gray-800 leading-snug">
                {item.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
