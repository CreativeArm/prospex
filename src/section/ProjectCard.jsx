import { motion } from "framer-motion";
import { useState } from "react";
import FlipBook from "../components/FlipBook";

export function ProjectCard({ project, luxuryEase }) {
  const [isOpen, setIsOpen] = useState(false);
  const isBook = project.type === "book";

  const handleClick = () => {
    if (isBook) {
      setIsOpen(true);
    } else if (project.link) {
      window.open(project.link, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <motion.div layout className="group w-full" onClick={handleClick}>
      <div className="bg-white rounded-2xl p-4 shadow-xl font-inter cursor-pointer border border-gray-100 transition-transform duration-300 hover:border-emerald-100">
        {/* Browser-style Top Bar */}
        <div className="flex items-center justify-between mb-4 px-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
          </div>
          <div className="bg-gray-100 px-4 py-1 rounded-md text-[10px] text-gray-400 w-1/2 text-center truncate italic">
            {/* Dynamic URL display */}
            {isBook
              ? project.pdfUrl
              : project.link?.replace("https://", "") || "view-project.com"}
          </div>
          <div className="w-4" />
        </div>

        {/* Viewer Area */}
        <div className="relative aspect-4/3 rounded-xl bg-[#F3F4F6] overflow-hidden">
          {isBook ? (
            <div className="w-full h-full">
              {isOpen ? (
                <FlipBook pdfUrl={project.pdfUrl} />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-12 text-center">
                  <div className="w-24 h-32 bg-white shadow-lg rounded-sm mb-4 flex flex-col p-2 gap-2">
                    <div className="h-2 bg-emerald-900 w-full" />
                    <div className="h-1 bg-gray-100 w-3/4" />
                    <div className="h-1 bg-gray-100 w-full" />
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-900">
                    Click to interact with proposal
                  </p>
                </div>
              )}
            </div>
          ) : (
            <>
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Overlay for website hover */}
              <div className="absolute inset-0 bg-emerald-900/0 group-hover:bg-emerald-900/10 transition-colors duration-300 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 bg-white text-emerald-900 px-4 py-2 rounded-full text-xs font-bold shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  Visit Website
                </span>
              </div>
            </>
          )}
        </div>

        <div className="mt-6 px-2 pb-2">
          <h3 className="text-xl font-casko text-prospex-navy group-hover:text-prospex-emerald transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-gray-400 font-inter">{project.subText}</p>
        </div>
      </div>
    </motion.div>
  );
}
