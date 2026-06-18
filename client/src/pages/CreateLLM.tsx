"use client";

/*
 * DESIGN: Liquid Infrastructure - Fluid Premium Tech
 * Create LLM Page: Streamlined - just hero, pipeline card, and brief form
 */

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import {
  Brain,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  ArrowRight,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { getApiUrl } from "@/lib/api";

// Pipeline status chips that animate in sequence
const pipelineSteps = [
  { id: 1, label: "Model Selected", icon: Brain, color: "from-indigo to-purple-500" },
  { id: 2, label: "GPU Allocated", icon: Cpu, color: "from-purple-500 to-pink-500" },
  { id: 3, label: "RAG Wired", icon: Database, color: "from-pink-500 to-orange-500" },
  { id: 4, label: "API Ready", icon: Code2, color: "from-orange-500 to-cyan" },
];

interface BriefData {
  assistantName: string;
  whatItDoes: string;
  name: string;
  email: string;
  phone: string;
  acceptedTerms: boolean;
}

const initialBriefData: BriefData = {
  assistantName: "",
  whatItDoes: "",
  name: "",
  email: "",
  phone: "",
  acceptedTerms: false,
};

export default function CreateLLM() {
  const pathname = usePathname();
  const isContactPage = pathname === "/contact";
  const [activePipelineStep, setActivePipelineStep] = useState(0);
  const [briefData, setBriefData] = useState<BriefData>(initialBriefData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Animate pipeline steps sequentially
  useEffect(() => {
    const interval = setInterval(() => {
      setActivePipelineStep((prev) => (prev + 1) % pipelineSteps.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target as any;
    if (type === "checkbox") {
      setBriefData((prev) => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
    } else if (name === "phone") {
      const normalizedPhone = value
        .replace(/[^\d+]/g, "")
        .replace(/(?!^)\+/g, "");
      setBriefData((prev) => ({ ...prev, [name]: normalizedPhone }));
    } else {
      setBriefData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!briefData.assistantName || !briefData.whatItDoes || !briefData.name || !briefData.email || !briefData.phone) {
      toast.error("Please fill in all fields");
      return;
    }

    if (!briefData.acceptedTerms) {
      toast.error("Please accept the Terms and Conditions");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(briefData.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    const phoneRegex = /^\+?\d+$/;
    if (!phoneRegex.test(briefData.phone)) {
      toast.error("Phone number can contain only digits and an optional leading +");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(getApiUrl("/api/avatar/rag-wired"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          assistant_name: briefData.assistantName,
          assistant_goal: briefData.whatItDoes,
          name: briefData.name,
          email: briefData.email,
          phone_number: briefData.phone,
        }),
      });

      if (response.ok) {
        setIsSubmitting(false);
        setIsSubmitted(true);
        toast.success("Brief submitted! We'll be in touch soon.");

        // Reset after 3 seconds
        setTimeout(() => {
          setBriefData(initialBriefData);
          setIsSubmitted(false);
        }, 3000);
      } else {
        throw new Error("Form submission failed");
      }
    } catch (error) {
      setIsSubmitting(false);
      toast.error("Failed to submit. Please try again.");
      console.error("Form submission error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-navy-dark via-background to-navy-light/20" />

          <div className="container relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-10 sm:mb-14 lg:mb-16"
            >
              <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl mb-4 sm:mb-6">
                {isContactPage ? (
                  <>
                    Contact{" "}
                    <span className="gradient-text-indigo">our team</span>
                  </>
                ) : (
                  <>
                    Create your{" "}
                    <span className="gradient-text-indigo">digital worker</span>
                  </>
                )}
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
                {isContactPage
                  ? "Tell us about your business goals and AI worker needs. Our team will guide you from planning to deployment."
                  : "Tell us about your digital worker. Powered by GPT-5, we'll handle the infrastructure."}
              </p>
            </motion.div>

            {/* Pipeline Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-2xl mx-auto mb-12"
            >
              <div className="glass-card-strong p-5 sm:p-6 lg:p-8">
                <h2 className="font-display font-bold text-xl mb-6 text-center">
                  Qiko is deploying your digital worker
                </h2>

                {/* Pipeline Status Chips */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                  {pipelineSteps.map((step, index) => {
                    const Icon = step.icon;
                    const isActive = index === activePipelineStep;

                    return (
                      <motion.div
                        key={step.id}
                        animate={{
                          scale: isActive ? 1.05 : 1,
                          opacity: isActive ? 1 : 0.6,
                        }}
                        transition={{ duration: 0.3 }}
                        className={`p-3 rounded-xl text-center transition-all ${
                          isActive
                            ? "bg-gradient-to-r " + step.color + " text-white shadow-lg"
                            : "bg-white/5 text-foreground"
                        }`}
                      >
                        <Icon className="w-5 h-5 mx-auto mb-2" />
                        <p className="text-xs font-medium">{step.label}</p>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Brief Form */}
                <AnimatePresence mode="wait">
                  {!isSubmitted ? (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-4"
                    >
                      <div>
                        <Label htmlFor="assistantName" className="text-sm font-medium">
                          Assistant Name *
                        </Label>
                        <Input
                          id="assistantName"
                          name="assistantName"
                          placeholder="e.g., Alex.AI"
                          value={briefData.assistantName}
                          onChange={handleInputChange}
                          className="mt-2 bg-white/5 border-white/10"
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="whatItDoes" className="text-sm font-medium">
                          What should it do? *
                        </Label>
                        <Textarea
                          id="whatItDoes"
                          name="whatItDoes"
                          placeholder="Describe what your assistant should do in plain English..."
                          value={briefData.whatItDoes}
                          onChange={handleInputChange}
                          className="mt-2 bg-white/5 border-white/10 min-h-24"
                          required
                        />
                      </div>

                      <div className="border-t border-border/30 pt-4">
                        <p className="text-xs text-muted-foreground mb-4">
                          We'll follow up with you to discuss data sources and launch details.
                        </p>

                        <div>
                          <Label htmlFor="name" className="text-sm font-medium">
                            Your Name *
                          </Label>
                          <Input
                            id="name"
                            name="name"
                            placeholder="Your name"
                            value={briefData.name}
                            onChange={handleInputChange}
                            className="mt-2 bg-white/5 border-white/10"
                            required
                          />
                        </div>

                        <div className="mt-3">
                          <Label htmlFor="email" className="text-sm font-medium">
                            Email *
                          </Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="your@email.com"
                            value={briefData.email}
                            onChange={handleInputChange}
                            className="mt-2 bg-white/5 border-white/10"
                            required
                          />
                        </div>

                        <div className="mt-3">
                          <Label htmlFor="phone" className="text-sm font-medium">
                            Phone Number *
                          </Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            placeholder="+15551234567"
                            value={briefData.phone}
                            onChange={handleInputChange}
                            className="mt-2 bg-white/5 border-white/10"
                            inputMode="tel"
                            required
                          />
                        </div>

                        <div className="mt-4 p-3 bg-white/5 rounded-lg border border-white/10">
                          <label className="flex items-start gap-3 cursor-pointer">
                            <input
                              type="checkbox"
                              name="acceptedTerms"
                              checked={briefData.acceptedTerms}
                              onChange={handleInputChange}
                              className="mt-1 w-4 h-4 rounded border-white/20 bg-white/5"
                              required
                            />
                            <span className="text-xs text-muted-foreground">
                              I agree to the{" "}
                              <a
                                href="/terms"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-cyan hover:text-cyan/80 underline"
                              >
                                Terms and Conditions
                              </a>
                            </span>
                          </label>
                        </div>

                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full mt-6 bg-gradient-to-r from-indigo to-cyan hover:opacity-90 disabled:opacity-60"
                        >
                          {isSubmitting ? "Submitting..." : "Submit"}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-8"
                    >
                      <CheckCircle2 className="w-12 h-12 text-cyan mx-auto mb-4" />
                      <h3 className="font-display font-bold text-xl mb-2">
                        Brief submitted!
                      </h3>
                      <p className="text-muted-foreground">
                        We'll review your brief and follow up within 24 hours.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
