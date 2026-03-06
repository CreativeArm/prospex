import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    question: "What does Prospex Digitas do?",
    answer:
      "Prospex Digitas is a multi-digital solutions company. We provide everything from brand identity and web development to SEO optimization and business plan development to help your business grow.",
  },
  {
    question: "Who can work with Prospex Digitas?",
    answer:
      "We work with startups, entrepreneurs, non-profits, and established corporate brands. If you're looking to scale your digital presence, we have a solution for you.",
  },
  {
    question: "Do you provide ongoing support after project delivery?",
    answer:
      "Absolutely. We believe in long-term partnerships and offer various support packages to ensure your digital systems continue to perform at their best.",
  },
  {
    question: "Can you help improve my existing website or brand?",
    answer:
      "Yes, we specialize in digital transformations. We can audit your current assets and provide a strategic plan to modernize and optimize them.",
  },
  {
    question: "How do I get started?",
    answer:
      "Simply click the 'Schedule a Call' button or use our contact form. We'll set up an initial consultation to discuss your goals and how we can achieve them.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="w-full py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section Title */}
        <h2 className="font-edu text-4xl lg:text-5xl text-center text-[#1B2845] mb-16">
          Frequently Asked Questions
        </h2>

        {/* FAQ List */}
        <div className="space-y-0">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-gray-200">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full py-6 flex items-center justify-between text-left group"
              >
                <span className="text-lg md:text-xl text-gray-700 font-medium group-hover:text-[#06644E] transition-colors">
                  {faq.question}
                </span>

                {/* Plus Icon with Rotation */}
                <motion.div
                  animate={{ rotate: openIndex === index ? 45 : 0 }}
                  className={`flex-shrink-0 ml-4 p-1 rounded-full border ${
                    openIndex === index
                      ? "border-[#06644E] text-[#06644E]"
                      : "border-gray-300 text-gray-400"
                  }`}
                >
                  <Plus size={20} />
                </motion.div>
              </button>

              {/* Collapsible Content */}
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="pb-8 text-gray-500 leading-relaxed max-w-3xl">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
