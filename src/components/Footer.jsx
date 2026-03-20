import { motion } from "framer-motion";
import {
  ArrowRight,
  Twitter,
  Instagram,
  Linkedin,
  Calendar,
  Facebook,
} from "lucide-react";
import FooterImg from "../assets/footerImg.png";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Replace this with your actual Google Calendar Booking Link
  const bookingUrl = "https://calendar.app.google/3NmYwKoH9TJ75cDy9";

  const handleBookingRedirect = () => {
    window.open(bookingUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <footer className="w-full">
      {/* FINAL CTA SECTION */}
      <section className="relative h-112.5 flex items-center justify-center overflow-hidden">
        {/* Background Image with Dark Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={FooterImg}
            alt="Business meeting"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-prospex-navy/85 backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto space-y-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white text-4xl md:text-6xl font-inter font-medium leading-tight"
          >
            Ready to standardize your business digitally?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-inter font-light text-xl md:text-2xl text-emerald-400"
          >
            Let us build, brand, and position you for success.
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "#055340" }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBookingRedirect}
            className="bg-prospex-emerald text-white px-10 py-4 rounded-full flex items-center gap-3 mx-auto mt-10 shadow-2xl shadow-emerald-900/40 transition-all font-medium font-inter"
          >
            Schedule a Call
          </motion.button>
        </div>
      </section>

      {/* BOTTOM FOOTER */}
      <section className="bg-prospex-navy py-20 px-6 lg:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col items-start gap-10">
          <div className="space-y-4">
            <p className="text-gray-400 text-lg font-light tracking-wide">
              Everyone talks about brand voice.
            </p>
            <h3 className="text-white text-xl md:text-2xl font-inter ">
              We help brands speak in full sentences.
            </h3>
          </div>

          {/* Social Icons & Copyright Row */}
          <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-t border-white/10 pt-10">
            <div className="flex gap-8 text-emerald-500">
              <a
                href="https://www.facebook.com/profile.php?id=61579687572275"
                className="hover:text-white hover:-translate-y-1 transition-all"
              >
                <Facebook size={22} />
              </a>
              <a
                href="https://www.instagram.com/prospexdigitas?igsh=NnBkYXJpYjR2aG9z&utm_source=qr"
                className="hover:text-white hover:-translate-y-1 transition-all"
              >
                <Instagram size={22} />
              </a>
              <a
                href="https://www.linkedin.com/in/prospex-digitas-0a0b103b7"
                className="hover:text-white hover:-translate-y-1 transition-all"
              >
                <Linkedin size={22} />
              </a>
            </div>

            <p className="text-gray-500 text-sm font-light tracking-widest uppercase">
              Prospex Digitas {currentYear} — All Rights Reserved
            </p>
          </div>
        </div>
      </section>
    </footer>
  );
}
