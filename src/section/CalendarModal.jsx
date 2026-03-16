import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export function CalendarModal({ isOpen, onClose }) {
  // Replace this with your Google Calendar Appointment link
  // To get this: Google Calendar > Settings > Appointment Schedules
  const calendarUrl = "https://calendar.app.google/3NmYwKoH9TJ75cDy9";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] cursor-pointer"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-4 md:inset-10 lg:inset-20 bg-white z-[101] rounded-3xl overflow-hidden shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-gray-100">
              <div>
                <h3 className="text-xl font-bold text-gray-800 font-inter">
                  Schedule a Discovery Call
                </h3>
                <p className="text-sm text-gray-500">
                  Select a time that works best for you.
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={24} className="text-gray-400" />
              </button>
            </div>

            {/* Calendar Embed */}
            <div className="flex-grow w-full bg-gray-50">
              <iframe
                src={calendarUrl}
                className="w-full h-full"
                frameBorder="0"
                scrolling="no"
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
