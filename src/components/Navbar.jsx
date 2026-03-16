import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { navbarSlideDown, mobileMenuSlide } from "../animations/PageAnimation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Our Services", path: "/services" },
    { label: "About", path: "/about" },
    { label: "Portfolio", path: "/Portfolio" },
  ];

  return (
    <motion.nav
      variants={navbarSlideDown}
      initial="hidden"
      animate="visible"
      className=" absolute top-0 left-0 w-full px-4 py-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto sticky top-0 z-50">
        <div className="bg-white rounded-full shadow-sm px-5 py-3 flex items-center justify-between">
          {/* Logo */}
          <div className="relative w-16 h-10 flex items-center">
            <Link to="/" className="absolute left-0 top-1/2 -translate-y-1/2">
              <img
                src="/icon.png"
                alt="Prospex Logo"
                className="w-40 h-40 min-w-[160px] object-contain drop-shadow-sm"
              />
            </Link>
          </div>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map(({ label, path }) => (
              <li key={label}>
                <Link
                  to={path}
                  className={`text-sm font-medium transition-colors ${
                    location.pathname === path
                      ? "text-emerald-700 font-semibold"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <Link
            to="/contact"
            className="hidden md:block bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold px-6 py-2.5 rounded-full"
          >
            Work with Us
          </Link>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center"
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              variants={mobileMenuSlide}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="md:hidden mt-3 bg-white rounded-3xl shadow-md overflow-hidden"
            >
              <ul className="flex flex-col px-6 py-4 gap-2">
                {navLinks.map(({ label, path }) => (
                  <li key={label}>
                    <Link
                      to={path}
                      onClick={() => setIsOpen(false)}
                      className={`block py-2 px-3 rounded-xl text-sm font-medium ${
                        location.pathname === path
                          ? "text-emerald-700 bg-emerald-50 font-semibold"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {label}
                    </Link>
                  </li>
                ))}

                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="mt-3 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold px-6 py-3 rounded-full text-center"
                >
                  Work with Us
                </Link>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
