import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus, ArrowRight } from "lucide-react";
import { getOnboardingUrl } from "@/lib/urls";

const PLACEHOLDER_TEXTS = [
  "I am a real estate agent",
  "I am a market researcher",
  "I am a sales trainer",
  "I am a consultant",
  "I am a recruiter",
  "I am a travel specialist",
];

export default function ChatbotHero() {
  const [input, setInput] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [isFocused, setIsFocused] = useState(false);

  // Cycle through placeholder texts with typing animation
  useEffect(() => {
    const currentPlaceholder = PLACEHOLDER_TEXTS[placeholderIndex];
    let charIndex = 0;
    let timeout: NodeJS.Timeout;

    if (isTyping && displayedText.length < currentPlaceholder.length) {
      timeout = setTimeout(() => {
        setDisplayedText(currentPlaceholder.slice(0, displayedText.length + 1));
      }, 50);
    } else if (isTyping && displayedText.length === currentPlaceholder.length) {
      // Pause before switching to next placeholder
      timeout = setTimeout(() => {
        setIsTyping(false);
      }, 2000);
    } else if (!isTyping && displayedText.length > 0) {
      // Delete characters
      timeout = setTimeout(() => {
        setDisplayedText(displayedText.slice(0, -1));
      }, 30);
    } else if (!isTyping && displayedText.length === 0) {
      // Move to next placeholder
      setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDER_TEXTS.length);
      setIsTyping(true);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isTyping, placeholderIndex]);

  const handleInteraction = () => {
    // Track the interaction and redirect
    window.location.href = getOnboardingUrl();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && input.trim()) {
      handleInteraction();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.3 }}
      className="w-full max-w-4xl"
    >
      {/* Input card with neon border */}
      <div className="relative max-w-xl mx-auto mb-8 group">
        {/* Animated border glow */}
        <div
          className="absolute -inset-[1px] rounded-2xl opacity-75 group-hover:opacity-100 transition-opacity"
          style={{
            background:
              "linear-gradient(135deg, #6366F1, #22D3EE, #A855F7, #6366F1)",
            backgroundSize: "300% 300%",
            animation: "gradient-shift 4s ease infinite",
          }}
        />

        <div className="relative bg-[#0a0f1a] rounded-2xl p-6">
          <div className="relative mb-4">
            <input
              type="text"
              value={input}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder=""
              className="w-full bg-transparent text-white text-lg outline-none"
            />

            {!input && !isFocused && (
              <div className="absolute top-0 left-0 pointer-events-none text-lg text-slate-400">
                {displayedText}
                <span className="inline-block w-0.5 h-5 bg-[#6366F1] ml-0.5 animate-pulse shadow-lg shadow-[#6366F1]/50" />
              </div>
            )}

            {!input && isFocused && (
              <div className="absolute top-0 left-0 pointer-events-none text-lg text-slate-500">
                {displayedText}
                <span className="inline-block w-0.5 h-5 bg-[#6366F1] ml-0.5 animate-pulse shadow-lg shadow-[#6366F1]/50" />
              </div>
            )}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleInteraction}
                className="p-2 rounded-full bg-white/5 hover:bg-[#6366F1]/20 transition-colors border border-white/10 hover:border-[#6366F1]/50"
              >
                <Plus className="w-4 h-4 text-slate-400" />
              </motion.button>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleInteraction}
              className="bg-gradient-to-r from-[#6366F1] to-[#22D3EE] text-white font-semibold px-6 py-2.5 rounded-full flex items-center gap-2 shadow-lg shadow-[#6366F1]/30 hover:shadow-[#6366F1]/50"
            >
              Start Building
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
