import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import img1 from "../assets/services/img1.png";
import img2 from "../assets/services/img2.png";
import img3 from "../assets/services/img3.png";
import img4 from "../assets/services/img4.png";
import img5 from "../assets/services/img5.png";
import img6 from "../assets/services/img6.png";
import img7 from "../assets/services/img7.png";
import img8 from "../assets/services/img8.png";

const services = [
  {
    title: "Brand Identity Design",
    description:
      "We create strong, memorable brand identities that communicate value and trust.",
    features: [
      "Logo design",
      "Brand guidelines",
      "Color systems and typography",
      "Brand voice and messaging",
      "Visual consistency across platforms",
    ],
    image: img1, // Replace with your image
    reverse: false,
  },
  {
    title: "Marketing and Digital Strategy",
    description: "We help you reach the right audience with the right message.",
    features: [
      "Digital marketing strategy",
      "Social media marketing",
      "Campaign planning and execution",
      "Email marketing",
      "Analytics and performance tracking",
    ],
    image: img2, // Replace with your image
    reverse: true,
  },
  {
    title: "Website Design and Development",
    description:
      "We design and develop fast, responsive, and conversion focused websites.",
    features: [
      "Business websites",
      "E-commerce websites",
      "Landing pages",
      "Web applications",
      "Performance and security optimization",
    ],
    image: img3, // Replace with your image
    reverse: false,
  },
  {
    title: "Mobile App and Web App Development",
    description:
      "We build functional, scalable applications tailored to your business needs.",
    features: [
      "Android and iOS apps",
      "Progressive web apps",
      "Custom dashboards",
      "API integrations",
      "Maintenance and updates",
    ],
    image: img4, // Replace with your image
    reverse: true,
  },
  {
    title: "SEO Optimizationy",
    description:
      "We optimize your online presence to rank higher and attract organic traffic.",
    features: [
      "Keyword research",
      "On page SEO",
      "Technical SEO",
      "Content optimization",
      "Local and global SEO strategies",
    ],
    image: img5, // Replace with your image
    reverse: false,
  },
  {
    title: "Content Creationy",
    description: "We create content that informs, engages, and converts.",
    features: [
      "Website copywriting",
      "Blog articles",
      "Social media content",
      "Marketing visuals",
      "Video and multimedia content",
    ],
    image: img6, // Replace with your image
    reverse: true,
  },
  {
    title: "Business Plan Writing",
    description:
      "We help businesses and organizations secure funding through professional grant writing.",
    features: [
      "Grant research and identification",
      "Proposal writing",
      "Business documentation",
      "Compliance and submission supportg",
      "Review and editing",
    ],
    image: img7, // Replace with your image
    reverse: false,
  },
];

export default function ServiceList() {
  return (
    <section className="w-full py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header Statement */}
        <div className="max-w-3xl mx-auto text-center mb-24">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              visible: { transition: { staggerChildren: 0.15 } }, // Adjust speed here
              hidden: {},
            }}
            className="font-inter text-2xl md:text-3xl text-[#06644E] leading-relaxed font-medium"
          >
            {"At Prospex Digitas, we deliver end to end digital services designed to build credibility, increase visibility, and drive growth."
              .split(" ")
              .map((word, i) => (
                <motion.span
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="inline-block mr-2"
                >
                  {word}
                </motion.span>
              ))}
          </motion.h2>
        </div>

        {/* Services Grid */}
        <div className="space-y-32">
          {services.map((service, index) => (
            <div
              key={index}
              className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-24 ${service.reverse ? "lg:flex-row-reverse" : ""}`}
            >
              {/* Image Column */}
              <motion.div
                initial={{ opacity: 0, x: service.reverse ? 100 : -100 }} // Starts further outside
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }} // Trigger slightly before it hits the view
                transition={{
                  type: "spring",
                  stiffness: 50,
                  damping: 20,
                  duration: 1,
                }}
                className="w-full lg:w-1/2"
              >
                <div className="relative rounded-[1rem] overflow-hidden shadow-2xl">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-[400px] lg:h-[500px] object-cover"
                  />
                </div>
              </motion.div>

              {/* Text Column */}
              <motion.div
                initial={{ opacity: 0, x: service.reverse ? -100 : 100 }} // Opposite slide direction
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  type: "spring",
                  stiffness: 50,
                  damping: 20,
                  duration: 1,
                  delay: 0.2,
                }}
                className="w-full lg:w-1/2 space-y-8"
              >
                <h3 className="font-metamorphous text-4xl lg:text-5xl text-gray-800">
                  {service.title}
                </h3>
                <p className="font-inter text-gray-500 text-lg leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-5">
                  {service.features.map((feature, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }} // Staggered reveal
                      viewport={{ once: true }}
                      className="flex items-center gap-4 font-inter text-gray-700 group cursor-default"
                    >
                      {/* The Check Icon Container */}
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Check
                          size={14}
                          className="text-[#06644E] stroke-[3px]"
                        />
                      </div>

                      <span className="text-lg group-hover:text-[#06644E] transition-colors duration-300">
                        {feature}
                      </span>
                    </motion.li>
                  ))}
                </ul>

                <button className="flex items-center gap-3 bg-[#06644E] text-white px-8 py-3 rounded-full font-medium hover:bg-[#055340] transition-all group shadow-lg">
                  Get started today
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
