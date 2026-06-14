"use client";

import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, User, Calendar, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I am your Aventador S Coupé Assistant. 🏎️✨\n\nAsk me about specifications, performance features, or tell me 'I want to book a test drive' to schedule your experience!",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [bookingDetails, setBookingDetails] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = { role: "user", content: inputValue };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setLoading(true);

    try {
      // Send query to Next.js API route (works locally and on Netlify)
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          booking_details: bookingDetails,
        }),
      });

      if (!response.ok) throw new Error("Network response was not ok");
      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply },
      ]);
      if (data.booking_details) {
        setBookingDetails(data.booking_details);
      }
    } catch (error) {
      console.error("Chatbot communication error:", error);
      // Fail-safe fallback response if server is offline
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I'm having trouble connecting to the cockpit control systems. However, you can schedule a test drive directly using the form at the bottom of the page!",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickQuestion = (text: string) => {
    setInputValue(text);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-outfit">
      {/* Floating Action Button */}
      <motion.button
        id="chatbot-trigger"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="cursor-pointer w-14 h-14 bg-[#ffdb00] rounded-full flex items-center justify-center text-[#0b0b0b] shadow-[0_4px_20px_rgba(255,219,0,0.4)] transition-all"
        aria-label="Open Lamborghini Assistant"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </motion.button>

      {/* Expanded Chat Widget */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-16 right-0 w-[350px] md:w-[400px] h-[500px] glass-panel rounded-lg shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-4 border-b border-white/5 bg-[#ffdb00]/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#ffdb00] flex items-center justify-center text-[#0b0b0b]">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white tracking-widest uppercase">
                    Aventador Assistant
                  </h4>
                  <span className="text-[9px] text-[#ffdb00] tracking-wider uppercase font-semibold">
                    Stateful AI Co-pilot
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="cursor-pointer text-white/50 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat History Panel */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex gap-3 max-w-[85%] ${
                    msg.role === "user" ? "self-end flex-row-reverse" : "self-start"
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
                      msg.role === "user" ? "bg-white/10 text-white" : "bg-[#ffdb00]/20 text-[#ffdb00]"
                    }`}
                  >
                    {msg.role === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                  </div>
                  <div
                    className={`rounded-sm p-3 text-xs leading-relaxed ${
                      msg.role === "user"
                        ? "bg-[#ffdb00] text-[#0b0b0b] font-semibold"
                        : "bg-white/5 text-white/80 border border-white/5 whitespace-pre-line"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex gap-3 self-start max-w-[80%] items-center text-white/40 text-[10px] tracking-widest font-bold">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" /> ASSISTANT IS TYPING...
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Suggestions Chips */}
            {messages.length === 1 && (
              <div className="px-4 py-2 flex flex-wrap gap-2 border-t border-white/5">
                <button
                  onClick={() => handleQuickQuestion("What are the engine specs?")}
                  className="cursor-pointer text-[10px] bg-white/5 border border-white/10 text-white/60 hover:text-[#ffdb00] hover:border-[#ffdb00] px-2.5 py-1 rounded-full font-medium transition-colors"
                >
                  Engine Specs
                </button>
                <button
                  onClick={() => handleQuickQuestion("What is the top speed?")}
                  className="cursor-pointer text-[10px] bg-white/5 border border-white/10 text-white/60 hover:text-[#ffdb00] hover:border-[#ffdb00] px-2.5 py-1 rounded-full font-medium transition-colors"
                >
                  Top Speed
                </button>
                <button
                  onClick={() => handleQuickQuestion("How does 4 wheel steering work?")}
                  className="cursor-pointer text-[10px] bg-white/5 border border-white/10 text-white/60 hover:text-[#ffdb00] hover:border-[#ffdb00] px-2.5 py-1 rounded-full font-medium transition-colors"
                >
                  4-Wheel Steering
                </button>
                <button
                  onClick={() => handleQuickQuestion("I want to book a test drive")}
                  className="cursor-pointer text-[10px] bg-[#ffdb00]/10 border border-[#ffdb00]/20 text-[#ffdb00] hover:bg-[#ffdb00] hover:text-[#0b0b0b] px-2.5 py-1 rounded-full font-bold transition-colors"
                >
                  Book Test Drive
                </button>
              </div>
            )}

            {/* Booking state feedback inside chat */}
            {Object.keys(bookingDetails).length > 0 && (
              <div className="px-4 py-2 bg-white/5 border-t border-white/5 flex items-center justify-between text-[9px] tracking-wider text-white/40 uppercase">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3 h-3 text-[#ffdb00]" /> BOOKING DETAILS
                </span>
                <div className="flex gap-2">
                  {bookingDetails.name && <span className="text-white/80 font-bold">NAME</span>}
                  {bookingDetails.email && <span className="text-white/80 font-bold">• EMAIL</span>}
                  {bookingDetails.date && <span className="text-white/80 font-bold">• DATE</span>}
                </div>
              </div>
            )}

            {/* Message input */}
            <div className="p-3 border-t border-white/5 flex gap-2 bg-[#0d0d0d]">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask your question..."
                className="flex-1 bg-white/5 border border-white/10 focus:border-[#ffdb00] rounded-sm px-3 py-2 text-xs outline-none text-white placeholder-white/20 transition-all font-outfit"
              />
              <button
                onClick={handleSend}
                className="cursor-pointer p-2.5 bg-[#ffdb00] hover:bg-[#ffe600] text-[#0b0b0b] rounded-sm transition-colors flex items-center justify-center"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
