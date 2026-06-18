/*
 * DESIGN: Liquid Infrastructure - Fluid Premium Tech
 * ChatMockup: Realistic chat UI showing Alex.AI asking expert questions about French villas
 */

import { motion } from "framer-motion";
import { Send } from "lucide-react";

const messages = [
  {
    type: "user",
    text: "Hi Alex, I'm looking for a villa in Provence for a family reunion next summer. We'll be 12 people.",
  },
  {
    type: "ai",
    name: "Alex.AI",
    text: "Lovely! Provence is perfect for family gatherings. A few questions to find your ideal property:",
  },
  {
    type: "ai",
    name: "Alex.AI",
    text: "Do you prefer the Luberon valley (charming hilltop villages, lavender fields) or closer to the coast near Saint-Rémy (easier access, more amenities)?",
  },
  {
    type: "ai",
    name: "Alex.AI", 
    text: "Also, will you need a pool that's fenced for young children, or is an infinity-edge design with views more important?",
  },
  {
    type: "user",
    text: "Luberon sounds magical. We have toddlers so fenced pool is essential.",
  },
  {
    type: "ai",
    name: "Alex.AI",
    text: "Perfect choice. For the Luberon with child-safe pools, I'd recommend Mas de Bonnieux or Domaine des Oliviers—both have enclosed gardens and are near Gordes for day trips. Shall I compare their chef and concierge options?",
  },
];

export default function ChatMockup() {
  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Chat Window */}
      <div className="bg-[#1a1f2e] rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo/20 to-cyan/20 px-4 py-3 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo to-cyan flex items-center justify-center">
              <span className="font-display font-bold text-white text-sm">A</span>
            </div>
            <div>
              <p className="font-semibold text-white text-sm">Alex.AI</p>
              <p className="text-xs text-cyan">French Villa Expert • Online</p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="p-4 space-y-3 max-h-[380px] overflow-y-auto">
          {messages.map((msg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.3 }}
              className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 ${
                  msg.type === "user"
                    ? "bg-indigo text-white rounded-br-md"
                    : "bg-white/10 text-foreground rounded-bl-md"
                }`}
              >
                {msg.type === "ai" && (
                  <p className="text-[10px] text-cyan font-medium mb-1">{msg.name}</p>
                )}
                <p className="text-sm leading-relaxed">{msg.text}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Input */}
        <div className="px-4 py-3 border-t border-white/10">
          <div className="flex items-center gap-2 bg-white/5 rounded-xl px-4 py-2.5">
            <input
              type="text"
              placeholder="Type your message..."
              className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
              readOnly
            />
            <button className="w-8 h-8 rounded-lg bg-gradient-to-r from-indigo to-cyan flex items-center justify-center hover:opacity-90 transition-opacity">
              <Send className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Glow effect */}
      <div className="absolute -inset-4 bg-gradient-to-r from-indigo/10 to-cyan/10 rounded-3xl blur-2xl -z-10" />
    </div>
  );
}
