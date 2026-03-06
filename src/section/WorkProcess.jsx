import { motion } from "framer-motion";
import clip2 from "../assets/clips/clip2.mp4";

const steps = [
  {
    number: "1",
    title: "Contact Us",
    description:
      "Reach out through our website or email to tell us about your business and what you need. This helps us understand your goals and determine how we can support you.",
  },
  {
    number: "2",
    title: "Discovery Call",
    description:
      "During our scheduled call, we discuss your objectives, challenges, and expectations. We review your current digital presence and explore the best approach, timeline, and scope for your project.",
  },
  {
    number: "3",
    title: "Custom Proposal",
    description:
      "We prepare a tailored proposal outlining our strategy, deliverables, timeline, and investment. Once approved, we begin the project and work closely with you to bring your digital goals to life.",
  },
];

export default function WorkProcess() {
  return (
    <section className="w-full py-16 md:py-24 bg-[#005D4A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row md:gap-12 lg:gap-10 items-stretch">
          {/* Left Column: Video */}
          <motion.div
            // Mobile: Slides up | Desktop: Slides from left
            initial={{
              opacity: 0,
              x:
                typeof window !== "undefined" && window.innerWidth < 1024
                  ? 0
                  : -100,
              y: 50,
            }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ type: "spring", stiffness: 50, damping: 20 }}
            className="w-full lg:w-1/2 relative min-h-[300px] md:min-h-[450px]"
          >
            {/* sticky only active on large screens */}
            <div className="lg:sticky lg:top-24 h-full rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl bg-black aspect-video lg:aspect-auto">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover opacity-90"
              >
                <source src={clip2} type="video/mp4" />
                <img
                  src="/assets/video-placeholder.jpg"
                  alt="Process Fallback"
                />
              </video>
            </div>
          </motion.div>

          {/* Right Column: Content Card */}
          <motion.div
            // Mobile: Slides up | Desktop: Slides from right
            initial={{
              opacity: 0,
              x:
                typeof window !== "undefined" && window.innerWidth < 1024
                  ? 0
                  : 100,
              y: 50,
            }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              type: "spring",
              stiffness: 50,
              damping: 20,
              delay: 0.1,
            }}
            className="w-full lg:w-1/2 bg-white rounded-[1.5rem] md:rounded-[2.5rem] p-8 md:p-12 lg:p-16 shadow-2xl flex flex-col justify-center"
          >
            <h3 className="font-inter text-3xl md:text-4xl lg:text-5xl text-gray-800 mb-10 md:mb-12 font-medium tracking-tight">
              3 Steps to begin working with us
            </h3>

            <div className="space-y-10 md:space-y-12">
              {steps.map((step, i) => (
                <div key={i} className="relative group">
                  <div className="flex items-start gap-4 md:gap-6">
                    {/* Step Number Circle */}
                    <div className="flex-shrink-0 w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#333333] text-white flex items-center justify-center font-inter font-bold text-xs md:text-sm z-10">
                      {step.number}
                    </div>

                    {/* Text Content */}
                    <div className="space-y-2 md:space-y-3">
                      <h4 className="font-inter text-lg md:text-xl text-gray-800 font-semibold group-hover:text-[#06644E] transition-colors duration-300">
                        {step.title}
                      </h4>
                      <p className="font-inter text-gray-500 leading-relaxed text-sm md:text-base">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Vertical connector line */}
                  {i !== steps.length - 1 && (
                    <div className="absolute left-[17px] md:left-[19px] top-10 md:top-12 bottom-[-40px] md:bottom-[-48px] w-[1.5px] bg-gray-100" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
