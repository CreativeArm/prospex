import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import clip from "../assets/clips/clip.mp4";
import newImage from "../assets/newImage.png";

export default function VideoSection() {
  const videoRef = useRef(null);
  const isInView = useInView(videoRef, { amount: 0.4 });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isInView) {
      video.play().catch(() => {}); // Catching the error prevents the Uncaught AbortError
    } else {
      video.pause();
    }
  }, [isInView]);

  return (
    <section className="w-full pb-20 bg-[#F8FAFC] ">
      <div className="max-w-full mx-auto">
        {/* VIDEO CONTAINER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative aspect-video w-full overflow-hidden bg-gray-200 mb-24 h-[400px] sm:h-[700px]"
        >
          <video
            ref={videoRef}
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src={clip} type="video/mp4" />
          </video>
        </motion.div>

        {/* CONTENT GRID: WHO WE ARE */}
        <section className="w-full py-20  overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
              {/* Left Text Side - Slides in from Left */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="space-y-8 order-2 lg:order-1"
              >
                <div className="space-y-2">
                  <span className="text-4xl text-[#06644E] block italic font-edu">
                    Who we are
                  </span>
                </div>

                <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
                  <p>
                    <span className="font-metamorphous font-bold text-gray-900">
                      Prospex Digitas
                    </span>{" "}
                    is a multi digital solutions company focused on helping
                    individuals, startups, and established businesses transform
                    ideas into powerful digital experiences. We combine
                    strategy, creativity, and technology to create systems that
                    work, scale, and convert.
                  </p>

                  <p className="font-light">
                    Our approach is simple. We design with purpose, build with
                    clarity, and market for results.
                  </p>
                </div>
              </motion.div>

              {/* Right Image Side - Slides in from Right */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                className="relative order-1 lg:order-2 flex justify-center lg:justify-end"
              >
                {/* Background Decorative Shape */}
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-emerald-50 rounded-full blur-3xl -z-10" />

                {/* Image Container with reduced height */}
                <div className="rounded-[20px] overflow-hidden shadow-xl w-full max-w-md lg:max-h-[500px]">
                  <img
                    src={newImage}
                    alt="Digital Solutions"
                    className="w-full h-full object-cover aspect-[4/5] lg:aspect-auto"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
