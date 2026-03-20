import { motion } from "framer-motion";
import contact from "../assets/contact.jpg";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Facebook,
  Instagram,
  Globe,
  Linkedin,
  Send,
  Phone,
  MapPin,
  Mail,
} from "lucide-react";

export default function Contact() {
  const luxuryEase = [0.22, 1, 0.36, 1];
  const form = useRef();
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState(""); // "success" or "error"

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID, // Pulls from .env
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID, // Pulls from .env
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY, // Pulls from .env
      )
      .then(
        (result) => {
          setIsSending(false);
          setStatus("success");
          form.current.reset();
        },
        (error) => {
          setIsSending(false);
          setStatus("error");
          console.error("EmailJS Error:", error);
        },
      );
  };

  return (
    <div className="w-full bg-[#F9FAFB]">
      {/* 1. Hero Section */}
      <section className="relative w-full h-[50vh] flex items-center justify-center overflow-hidden px-4 pt-10">
        <div className="absolute inset-0 z-0">
          <img
            src={contact}
            alt="Contact Prospex"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
        </div>
        <div className="relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: luxuryEase }}
            className="font-inter font-light text-6xl md:text-8xl text-emerald-100/90"
          >
            Contact
          </motion.h1>
        </div>
      </section>

      {/* 2. Contact Content Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
        <div className="flex flex-col lg:flex-row gap-20">
          {/* Left Column: Contact Details */}
          <div className="w-full lg:w-1/2 space-y-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: luxuryEase }}
            >
              <h2 className="text-4xl md:text-5xl font-inter text-gray-800 font-medium leading-tight mb-6">
                We are always ready to help you and answer your questions
              </h2>
              <p className="text-[#06644E] font-inter text-lg">
                Each project reflects our commitment to quality, strategy, and
                results.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-12 gap-x-6">
              {/* Phone */}
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 shrink-0 rounded-full bg-emerald-50 flex items-center justify-center text-[#06644E] group-hover:bg-[#06644E] group-hover:text-white transition-colors duration-300">
                  <Phone size={20} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-inter sm:text-xl text-gray-800 text-lg">
                    Phone no
                  </h4>
                  <p className="text-gray-500 font-inter">+44 7423 160351</p>
                  <p className="text-gray-500 font-inter">+234 813 432 3396</p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 shrink-0 rounded-full bg-emerald-50 flex items-center justify-center text-[#06644E] group-hover:bg-[#06644E] group-hover:text-white transition-colors duration-300">
                  <MapPin size={20} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-inter sm:text-xl text-gray-800 text-lg">
                    Our Location
                  </h4>
                  <p className="text-gray-500 font-inter leading-relaxed text-sm">
                    16 kilmaine Avenue Manchester UK.
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 shrink-0 rounded-full bg-emerald-50 flex items-center justify-center text-[#06644E] group-hover:bg-[#06644E] group-hover:text-white transition-colors duration-300">
                  <Mail size={20} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-inter sm:text-xl text-gray-800 text-lg">
                    Email
                  </h4>
                  <p className="text-gray-500 font-inter">
                    info@prospexdigital.com
                  </p>
                </div>
              </div>

              {/* Socials */}
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 shrink-0 rounded-full bg-emerald-50 flex items-center justify-center text-[#06644E] group-hover:bg-[#06644E] group-hover:text-white transition-colors duration-300">
                  <a href=""></a>
                  <Globe size={20} />
                </div>
                <div className="space-y-3">
                  <h4 className="font-inter sm:text-xl text-gray-800 text-lg">
                    Social Network
                  </h4>
                  <div className="flex gap-4">
                    {[
                      {
                        Icon: Facebook,
                        url: "https://www.facebook.com/profile.php?id=61579687572275",
                      },
                      {
                        Icon: Instagram,
                        url: "https://www.instagram.com/prospexdigitas?igsh=NnBkYXJpYjR2aG9z&utm_source=qr",
                      },
                      {
                        Icon: Linkedin,
                        url: "https://www.linkedin.com/in/prospex-digitas-0a0b103b7",
                      },
                    ].map(({ Icon, url }, i) => (
                      <a
                        key={i}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-[#06644E] transition-colors"
                      >
                        <Icon size={18} className="cursor-pointer" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Floating Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="w-full lg:w-1/2 bg-white rounded-3xl p-8 md:p-12 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-gray-50"
          >
            <div className="mb-10">
              <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                Get in Touch
              </h3>
              <p className="text-gray-400 text-sm">
                We'll get back to you within 24 hours.
              </p>
            </div>

            <form ref={form} onSubmit={sendEmail} className="space-y-8">
              {/* IMPORTANT: 'name' attributes must match your EmailJS Template variables (e.g., {{user_name}}) */}
              <input
                name="user_name"
                type="text"
                placeholder="Fullname"
                required
                className="w-full py-3 bg-transparent border-b border-gray-200 outline-none focus:border-[#06644E] transition-colors placeholder:text-gray-300"
              />
              <input
                name="user_email"
                type="email"
                placeholder="Email"
                required
                className="w-full py-3 bg-transparent border-b border-gray-200 outline-none focus:border-[#06644E] transition-colors placeholder:text-gray-300"
              />
              <input
                name="subject"
                type="text"
                placeholder="Subject"
                className="w-full py-3 bg-transparent border-b border-gray-200 outline-none focus:border-[#06644E] transition-colors placeholder:text-gray-300"
              />
              <textarea
                name="message"
                rows="4"
                placeholder="Message"
                required
                className="w-full py-3 bg-transparent border-b border-gray-200 outline-none focus:border-[#06644E] transition-colors resize-none placeholder:text-gray-300"
              ></textarea>

              <button
                type="submit"
                disabled={isSending}
                className={`w-full md:w-auto px-10 py-4 rounded-md flex items-center justify-center gap-3 font-medium transition-all transform active:scale-95 shadow-xl ${
                  status === "success" ? "bg-emerald-500" : "bg-[#06644E]"
                } text-white disabled:opacity-50`}
              >
                {isSending
                  ? "Sending..."
                  : status === "success"
                    ? "Message Sent!"
                    : status === "error"
                      ? "Try Again"
                      : "Send"}
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
