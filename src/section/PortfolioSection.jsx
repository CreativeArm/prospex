import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProjectCard } from "../section/ProjectCard";
import work1 from "../assets/simwa.png";
import work2 from "../assets/work2.jpg";
import work3 from "../assets/work3.png";
import work4 from "../assets/prospex.png";

const projects = [
  {
    id: 1,
    title: "SimwaEnergy.com",
    category: "Websites",
    subText: "Website Development",
    image: work1,
    link: "https://www.simwaenergy.com",
  },
  {
    id: 2,
    title: "Ife Closet",
    category: "Branding",
    subText: "Brand Identity",
    image: work2,
    link: null,
  },
  {
    id: 3,
    title: "Ferris Rock Solid Trucking",
    category: "Websites",
    subText: "Website Development",
    image: work3,
    link: "https://www.ferrisrocksolidtrucking.com",
  },
  {
    id: 4,
    title: "Prospex Digital",
    category: "Websites",
    subText: "Website Development",
    image: work4,
    link: "https://prospexdigital.com",
  },
  {
    id: 5,
    title: "Eco-Tech Growth",
    category: "Business Plan",
    subText: "Investor Proposal",
    type: "book",
    image: null,
    link: "/book1.pdf",
  },
];

const categories = ["All", "Websites", "Business Plan", "Branding", "Graphics"];

export function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState("All");
  const luxuryEase = [0.22, 1, 0.36, 1];

  const filtered = projects.filter(
    (p) => activeFilter === "All" || p.category === activeFilter,
  );

  return (
    <section className="w-full py-24 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-4xl mx-auto mb-20 space-y-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: luxuryEase }}
            className="text-3xl md:text-5xl font-inter text-gray-500 leading-tight font-medium"
          >
            We are proud to work with forward thinking brands...
          </motion.h2>
        </div>

        <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 mb-20">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`text-[10px] font-bold uppercase tracking-[0.25em] transition-all relative pb-2 ${
                activeFilter === cat
                  ? "text-prospex-emerald"
                  : "text-gray-300 hover:text-gray-500"
              }`}
            >
              {cat}
              {activeFilter === cat && (
                <motion.div
                  layoutId="underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-prospex-emerald"
                />
              )}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, ease: luxuryEase }}
              >
                {/* We pass the project object which now contains the 'link' */}
                <ProjectCard project={project} luxuryEase={luxuryEase} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
