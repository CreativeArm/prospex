import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navbarSlideDown, mobileMenuSlide } from "../animations/PageAnimation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const MotionNav = motion.nav;
  const MotionDiv = motion.div;

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Our Services", path: "/services" },
    { label: "About", path: "/about" },
    { label: "Portfolio", path: "/portfolio" },
    { label: "Blog", path: "/blog" },
  ];

  const isLinkActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }

    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <MotionNav
      variants={navbarSlideDown}
      initial="hidden"
      animate="visible"
      className="absolute left-0 top-0 w-full px-4 py-4 sm:px-6 lg:px-8"
    >
      <div className="sticky top-0 z-50 mx-auto max-w-7xl">
        <div className="flex items-center justify-between rounded-full bg-white px-5 py-3 shadow-sm">
          <div className="relative flex h-10 w-16 items-center">
            <Link to="/" className="absolute left-0 top-1/2 -translate-y-1/2">
              <img
                src="/icon.png"
                alt="Prospex Logo"
                className="h-40 w-40 min-w-[160px] object-contain drop-shadow-sm"
              />
            </Link>
          </div>

          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map(({ label, path }) => (
              <li key={label}>
                <Link
                  to={path}
                  className={`text-sm font-medium transition-colors ${
                    isLinkActive(path)
                      ? "font-semibold text-emerald-700"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            to="/contact"
            className="hidden rounded-full bg-emerald-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 md:block"
          >
            Work with Us
          </Link>

          <button
            onClick={() => setIsOpen((current) => !current)}
            className="flex h-10 w-10 items-center justify-center md:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <MotionDiv
              variants={mobileMenuSlide}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="mt-3 overflow-hidden rounded-3xl bg-white shadow-md md:hidden"
            >
              <ul className="flex flex-col gap-2 px-6 py-4">
                {navLinks.map(({ label, path }) => (
                  <li key={label}>
                    <Link
                      to={path}
                      onClick={() => setIsOpen(false)}
                      className={`block rounded-xl px-3 py-2 text-sm font-medium ${
                        isLinkActive(path)
                          ? "bg-emerald-50 font-semibold text-emerald-700"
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
                  className="mt-3 rounded-full bg-emerald-700 px-6 py-3 text-center text-sm font-semibold text-white hover:bg-emerald-800"
                >
                  Work with Us
                </Link>
              </ul>
            </MotionDiv>
          )}
        </AnimatePresence>
      </div>
    </MotionNav>
  );
}
