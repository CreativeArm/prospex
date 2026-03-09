import { motion } from "framer-motion";
import img1 from "../assets/services/img1.png";
import img2 from "../assets/services/img2.png";
import img3 from "../assets/services/img3.png";
import img4 from "../assets/services/img4.png";
import img5 from "../assets/services/img5.png";
import img6 from "../assets/services/img6.png";
import img7 from "../assets/services/img7.png";
import img8 from "../assets/services/img8.png";

const services = [
  { id: 1, title: "Brand Identity Design", img: img1 },
  {
    id: 2,
    title: "Marketing and Digital Strategy",
    img: img2,
  },
  {
    id: 3,
    title: "Website and Web App Development",
    img: img3,
  },
  {
    id: 4,
    title: "Mobile App Development",
    img: img4,
  },
  { id: 5, title: "SEO Optimization", img: img5 },
  { id: 6, title: "Content Creation", img: img6 },
  { id: 7, title: "Grant Writing", img: img7 },
  {
    id: 8,
    title: "Business Plan Development",
    img: img8,
  },
];

export default function ServicesSection() {
  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-20 space-y-4">
          <span className="font-edu text-2xl text-[#06644E]">What We Do</span>
          <h2 className="text-4xl lg:text-5xl font-inter text-[#06644E] leading-tight">
            Empowering Growth <br />
            and Success
          </h2>
        </div>

        {/* Stacking Cards Container */}
        <div className="flex flex-col gap-10">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.1 }}
      // This is the magic: sticky positioning with a dynamic top offset
      // so each card stacks slightly below the one before it.
      style={{ top: `${100 + index * 20}px` }}
      className="sticky w-full rounded-4xl bg-[#06644E] p-8 md:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 border border-white/10"
    >
      {/* Left Content */}
      <div className="flex-1 space-y-4">
        <span className="text-6xl md:text-9xl font-bold text-white/10 block leading-none">
          {service.id}
        </span>
        <h3 className=" text-2xl md:text-4xl text-white max-w-xs font-metamorphous">
          {service.title}
        </h3>
      </div>

      {/* Right Image */}
      <div className="w-full md:w-1/3 h-62.5 rounded-2xl overflow-hidden bg-white/20">
        <img
          src={service.img}
          alt={service.title}
          className="w-full h-full object-cover"
        />
      </div>
    </motion.div>
  );
}
