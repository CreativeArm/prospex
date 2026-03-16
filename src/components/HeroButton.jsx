import { motion } from "framer-motion";

export default function HeroButton() {
  const bookingUrl = "https://calendar.app.google/3NmYwKoH9TJ75cDy9";

  const handleRedirect = () => {
    // opens in a new tab so they don't lose your website
    window.open(bookingUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.button
      whileHover="hover"
      whileTap={{ scale: 0.96 }}
      onClick={handleRedirect}
      className="group flex items-center gap-4 rounded-lg bg-linear-to-r from-[#2D3A5F] via-prospex-emerald to-[#2D3A5F] pl-6 pr-2 py-2 text-white transition-all shadow-lg hover:shadow-emerald-900/20"
    >
      <span className="text-sm font-medium tracking-wide">Schedule a Call</span>

      {/* Icon Container */}
      <div className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-[5px] bg-white">
        {/* Main Arrow (Slides Out) */}
        <motion.div
          variants={{
            hover: { x: 30, y: -30 },
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="text-prospex-emerald"
        >
          <ArrowIcon />
        </motion.div>

        {/* Second Arrow (Slides In) */}
        <motion.div
          initial={{ x: -30, y: 30 }}
          variants={{
            hover: { x: 0, y: 0 },
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="absolute text-prospex-emerald opacity-0 group-hover:opacity-100"
        >
          <ArrowIcon />
        </motion.div>
      </div>
    </motion.button>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17L17 7M17 7H7M17 7V17" />
    </svg>
  );
}
