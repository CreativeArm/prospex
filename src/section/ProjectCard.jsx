import { motion } from "framer-motion";
import { useState } from "react";

// Note: Explicitly using 'export' here to fix your named import error
export function ProjectCard({ project, luxuryEase }) {
  const [isOpen, setIsOpen] = useState(false);
  const isBook = project.type === "book";

  const drivePdfUrl = project.driveLink ? `${project.driveLink}/preview` : null;

  return (
    <motion.div
      layout
      className="group perspective-1000"
      onClick={() => isBook && setIsOpen(!isOpen)} // Toggle open on click
    >
      <div className="bg-white rounded-2xl p-4 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.08)] text-inter cursor-pointer">
        {/* Browser Header */}
        <div className="flex gap-1.5 mb-4 px-1">
          <div className="w-2 h-2 rounded-full bg-gray-200" />
          <div className="w-2 h-2 rounded-full bg-gray-200" />
          <div className="w-2 h-2 rounded-full bg-gray-200" />
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-100">
          {isBook ? (
            <div className="w-full h-full relative preserve-3d">
              {/* Inside Content: The PDF Viewer */}
              <div className="absolute inset-0 bg-white">
                {isOpen && drivePdfUrl ? (
                  <iframe
                    src={drivePdfUrl}
                    className="w-full h-full border-none"
                    allow="autoplay"
                  />
                ) : (
                  <div className="p-8 flex flex-col justify-center h-full opacity-50">
                    <p className="text-xs font-bold uppercase mb-4">
                      Click to view full plan
                    </p>
                    <div className="space-y-3">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="h-1 bg-gray-100 w-full" />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Front Cover Animation */}
              <motion.div
                animate={{ rotateY: isOpen ? -110 : 0 }}
                transition={{ duration: 1.2, ease: luxuryEase }}
                className="absolute inset-0 z-10 origin-left shadow-2xl flex cursor-pointer"
              >
                {/* PDF-Inspired Cover Design */}
                <div className="w-[45%] bg-white h-full p-4 flex flex-col justify-center border-r border-gray-100">
                  <div className="bg-black text-white text-[10px] py-2 px-1 text-center font-bold">
                    {project.title}
                  </div>
                </div>
                <div className="w-[55%] bg-[#002B49] h-full p-6 flex flex-col justify-between text-white">
                  <span className="text-xl font-bold italic">2023</span>
                  <span className="text-sm font-medium border-t border-white/20 pt-2">
                    Business Plan
                  </span>
                </div>
              </motion.div>
            </div>
          ) : (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          )}
        </div>
        <div className="mt-8 px-2">
          <h3 className="text-2xl font-medium text-gray-700">
            {project.title}
          </h3>
          <p className="text-sm text-gray-400">{project.subText}</p>
        </div>
      </div>
    </motion.div>
  );
}
