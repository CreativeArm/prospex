import { motion } from "framer-motion";
import { ArrowRight, Import } from "lucide-react";
import { CalendarModal } from "./CalendarModal";
import { useState } from "react";

const industries = [
  {
    title: "Startups and Entrepreneurs",
    desc: "We help founders turn ideas into strong digital brands. From identity to launch ready platforms, we support early stage businesses with scalable solutions built for growth.",
  },
  {
    title: "Nonprofits and Foundations",
    desc: "We help mission driven organizations communicate impact, build trust, and reach wider audiences through clear messaging, strong digital presence, and grant support.",
  },
  {
    title: "Small and Medium Businesses",
    desc: "We partner with growing businesses to improve visibility, streamline operations, and compete effectively through professional branding, marketing, and digital systems.",
  },
  {
    title: "Tech and Digital Products",
    desc: "We support tech driven companies with product focused design, web and app development, and SEO strategies that improve adoption, usability, and growth.",
  },
  {
    title: "Corporate Brands",
    desc: "We deliver structured, high performance digital solutions that align with corporate standards, support large scale operations, and strengthen brand consistency across platforms.",
  },
  {
    title: "Retail and Service Based Businesses",
    desc: "We create customer focused digital experiences that attract, convert, and retain customers while supporting sales, bookings, and service delivery.",
  },
];

export default function Industries() {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  return (
    <section className="w-full py-24 bg-[#1B2845] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-edu text-4xl lg:text-5xl">Industries We Serve</h2>
          <div className="w-full h-px bg-white/10 max-w-4xl mx-auto" />
        </div>
        {/* Industries Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-12 mb-20">
          {industries.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group flex gap-6"
            >
              {/* Icon Container */}
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#06644E] transition-colors duration-300">
                <ArrowRight className="w-5 h-5 text-white/70 group-hover:text-white" />
              </div>

              {/* Text Content */}
              <div className="space-y-3">
                <h3 className="font-inter text-2xl group-hover:text-[#06644E] transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-400 leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        {/* Bottom CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="flex justify-center"
        >
          <button
            onClick={() => setIsCalendarOpen(true)}
            className="flex items-center gap-3 bg-white text-[#1B2845] px-10 py-4 rounded-full font-medium hover:bg-gray-100 transition-all shadow-xl hover:scale-105 active:scale-95"
          >
            Get started today
            <ArrowRight size={20} />
          </button>
        </motion.div>
        <CalendarModal
          isOpen={isCalendarOpen}
          onClose={() => setIsCalendarOpen(false)}
        />
      </div>
    </section>
  );
}
