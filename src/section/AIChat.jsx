import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";

// --- THE BRAIN (Logic) ---
function useChatLogic() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hi! I'm the Prospex Assistant. How can I help you scale today?",
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [isCollectingEmail, setIsCollectingEmail] = useState(false);

  const getResponse = (input) => {
    const text = input.toLowerCase();
    if (isCollectingEmail) {
      if (text.includes("@") && text.includes(".")) {
        setIsCollectingEmail(false);
        return `Perfect. I've logged your interest. One of our strategists will reach out to ${input} shortly.`;
      }
      return "That doesn't look like a valid email. Please provide a proper email!";
    }
    if (
      text.includes("price") ||
      text.includes("cost") ||
      text.includes("quote")
    ) {
      setIsCollectingEmail(true);
      return "Every project is custom-built. To give you an accurate estimate, what's your best business email?";
    }
    return "I'd love to help with that. We offer Web Dev, Branding, and SEO. Which interests you?";
  };

  const sendMessage = (input) => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { role: "user", content: input }]);
    setLoading(true);
    setTimeout(() => {
      const reply = getResponse(input);
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
      setLoading(false);
    }, 1000);
  };

  return { messages, sendMessage, loading, isCollectingEmail };
}

// --- THE FACE (UI) ---
export default function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const { messages, sendMessage, loading, isCollectingEmail } = useChatLogic();
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-4 w-[350px] sm:w-[350px] h-[520px] bg-white rounded-lg shadow-lg flex flex-col overflow-hidden border border-gray-100"
          >
            <div className="bg-[#06644E] p-6 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <Sparkles size={20} className="text-emerald-300" />
                <h3 className="font-inter text-lg">Prospex Bot</h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:rotate-90 transition-transform"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl font-inter text-sm shadow-sm ${
                      msg.role === "user"
                        ? "bg-[#1B2845] text-white"
                        : "bg-white text-gray-800"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex gap-1 bg-white w-fit p-3 rounded-2xl">
                  <motion.div
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="w-1.5 h-1.5 bg-emerald-600 rounded-full"
                  />
                  <motion.div
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ repeat: Infinity, duration: 0.8, delay: 0.2 }}
                    className="w-1.5 h-1.5 bg-emerald-600 rounded-full"
                  />
                  <motion.div
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ repeat: Infinity, duration: 0.8, delay: 0.4 }}
                    className="w-1.5 h-1.5 bg-emerald-600 rounded-full"
                  />
                </div>
              )}
              <div ref={scrollRef} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
                setInput("");
              }}
              className="p-4 bg-white border-t flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  isCollectingEmail
                    ? "Enter your email..."
                    : "Ask me anything..."
                }
                className="flex-1 font-inter text-sm bg-gray-100 rounded-xl px-4 py-3 outline-none"
              />
              <button
                type="submit"
                className="bg-[#06644E] text-white p-3 rounded-xl"
              >
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-[#06644E] rounded-full shadow-2xl flex items-center justify-center text-white"
      >
        <MessageCircle size={28} />
      </motion.button>
    </div>
  );
}
