"use client";

/*
 * DESIGN: Liquid Infrastructure - Fluid Premium Tech
 * About Page: Build trust - mission, philosophy, how we work, credibility
 * Sections: Hero, What Qiko Stands For, Philosophy, How We Work, Team, CTA
 */

import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import aboutHeroImage from "@/assets/images/about-hero_013ff360.png";
import Image from "next/image";
import { getOnboardingUrl } from "@/lib/urls";
import { motion } from "framer-motion";
import { useEffect } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Heart,
  Lightbulb,
  MessageSquare,
  Rocket,
  Server,
  Shield,
  Target,
  Users,
  Zap,
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function About() {
  const onboardingUrl = getOnboardingUrl();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 lg:pb-24 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={aboutHeroImage}
            alt="Qiko AI digital workforce platform interface"
            fill
            className="object-cover opacity-30"
            sizes="100vw"
            priority
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/90 to-background" />
          
          {/* Floating Orbs */}
          <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-indigo/15 rounded-full blur-[80px] animate-float" />
          <div className="absolute bottom-1/3 left-1/4 w-64 h-64 bg-cyan/10 rounded-full blur-[60px] animate-float-delayed" />
        </div>

        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="text-cyan font-medium text-sm uppercase tracking-wider">About Qiko</span>
            <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl leading-[1.1] mt-3 sm:mt-4 mb-4 sm:mb-6">
              Turning human expertise into{" "}
              <span className="gradient-text-indigo">scalable digital workers.</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground leading-relaxed">
              The future isn't one model that knows everything. It's millions of specialised digital workers that reflect real people and real businesses.
            </p>
          </motion.div>
        </div>
      </section>

      {/* What Qiko Stands For */}
      <section className="py-16 sm:py-20 lg:py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-navy-light/20 to-background" />
        
        <div className="container relative z-10">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center"
          >
            <motion.div variants={fadeInUp}>
              <span className="text-cyan font-medium text-sm uppercase tracking-wider">Our Mission</span>
              <h2 className="font-display font-black text-3xl sm:text-4xl mt-4 mb-6">
                What Qiko stands for
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Qiko exists to turn deep, human expertise into scalable, secure digital workers. We believe the most valuable AI isn't generic—it's personal, specialised, and built on real knowledge.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We're not building another chatbot platform. We're building the infrastructure that lets experts create and monetise their own digital workers at scale, without becoming engineers themselves.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="grid grid-cols-1 gap-6">
              {[
                {
                  icon: Heart,
                  title: "Creator-First",
                  description: "Everything we build starts with the creator's needs. Your expertise is the product; we're just the enablers.",
                },
                {
                  icon: Server,
                  title: "Infra-Serious",
                  description: "GPUs, security, performance—we obsess over the technical details so you don't have to.",
                },
                {
                  icon: Users,
                  title: "Long-Term Partner",
                  description: "Not a quick-fix no-code toy. We're here to build lasting AI businesses with you.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="glass-card p-6 flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo/20 to-cyan/20 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-indigo" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg mb-1">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-dark via-background to-navy-light/10" />
        
        <div className="container relative z-10">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-4xl mx-auto"
          >
            <motion.div variants={fadeInUp} className="text-center mb-10 sm:mb-14 lg:mb-16">
              <span className="text-cyan font-medium text-sm uppercase tracking-wider">Our Philosophy</span>
              <h2 className="font-display font-black text-3xl sm:text-4xl mt-4">
                Why digital workers matter
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
              {/* Generic Models */}
              <motion.div variants={fadeInUp} className="glass-card p-5 sm:p-6 lg:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <h3 className="font-display font-bold text-xl">Generic Models</h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  Generic models are great generalists, but they have fundamental limitations:
                </p>
                <ul className="space-y-3">
                  {[
                    "Hallucinate outside their training data",
                    "Don't understand a specific person's judgment",
                    "Can't be easily audited or constrained for one domain",
                    "Unpredictable latency due to shared infrastructure",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-muted-foreground text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50 mt-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Custom LLMs */}
              <motion.div variants={fadeInUp} className="glass-card-strong p-5 sm:p-6 lg:p-8 gradient-border">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo/30 to-cyan/30 flex items-center justify-center">
                    <Target className="w-5 h-5 text-cyan" />
                  </div>
                  <h3 className="font-display font-bold text-xl">Digital Workers</h3>
                </div>
                <p className="text-foreground mb-6">
                  Digital workers solve these problems by design:
                </p>
                <ul className="space-y-3">
                  {[
                    "Trained on narrowly defined domains for accuracy",
                    "Understand your specific judgment and style",
                    "Deployed with tight privacy and governance controls",
                    "Predictable latency—optimised for one job, not everything",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-foreground text-sm">
                      <CheckCircle2 className="w-4 h-4 text-cyan mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="py-16 sm:py-20 lg:py-24 relative">
        <div className="container relative z-10">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-10 sm:mb-14 lg:mb-16"
          >
            <motion.span variants={fadeInUp} className="text-cyan font-medium text-sm uppercase tracking-wider">
              Our Process
            </motion.span>
            <motion.h2 variants={fadeInUp} className="font-display font-black text-3xl sm:text-4xl mt-4 mb-6">
              How Qiko guides you through the process
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our app walks you through every step. No workshops, no waiting—just guided, self-service flows that get your digital worker live fast.
            </motion.p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="max-w-4xl mx-auto"
          >
            {[
              {
                step: "01",
                title: "Guided Brief",
                description: "Our app asks you the right questions. Tell us about your expertise, who you serve, and how your digital worker should behave. The app learns your niche in real-time.",
                icon: Lightbulb,
              },
              {
                step: "02",
                title: "Intelligent Data Intake",
                description: "Upload documents, transcripts, or connect your systems. Our app automatically identifies what's needed, validates quality, and flags gaps in your expertise.",
                icon: MessageSquare,
              },
              {
                step: "03",
                title: "Automatic Worker Configuration",
                description: "Based on your brief and data, the app recommends the best model, context window, and training approach. No technical decisions required.",
                icon: Target,
              },
              {
                step: "04",
                title: "Live Testing Dashboard",
                description: "Chat with your digital worker in real-time as it trains. See performance metrics, quality scores, and user feedback all in one place. Iterate instantly.",
                icon: Rocket,
              },
              {
                step: "05",
                title: "One-Click Monetisation",
                description: "Launch your digital worker with built-in billing, API keys, and user management. Set pricing, manage subscriptions, and track revenue all from the dashboard.",
                icon: Shield,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="flex gap-4 sm:gap-6 mb-6 sm:mb-8 last:mb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo/20 to-cyan/20 flex items-center justify-center border border-indigo/20">
                    <item.icon className="w-6 h-6 text-indigo" />
                  </div>
                  {index < 4 && (
                    <div className="w-px h-full bg-gradient-to-b from-indigo/30 to-transparent mt-4" />
                  )}
                </div>
                <div className="glass-card p-6 flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-mono text-indigo/60">{item.step}</span>
                    <h3 className="font-display font-bold text-lg">{item.title}</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 sm:py-20 lg:py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-navy-light/20 to-background" />
        
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="text-cyan font-medium text-sm uppercase tracking-wider">The Team</span>
            <h2 className="font-display font-black text-3xl sm:text-4xl mt-4 mb-6">
              Built by people who ship
            </h2>
            <div className="glass-card-strong p-5 sm:p-6 lg:p-8">
              <p className="text-lg text-foreground leading-relaxed mb-6">
                Qiko is built by a team with backgrounds in enterprise AI, infrastructure, and SaaS product building. We've shipped AI products in recruitment, travel, and digital workforce automation.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We're security-minded, experienced in production workloads, and committed to building tools that last. This isn't a side project—it's our mission.
              </p>
              
              <div className="mt-8 pt-6 border-t border-border/30 flex flex-wrap justify-center gap-4">
                {[
                  "Enterprise AI",
                  "Infrastructure",
                  "SaaS Products",
                  "Security",
                  "Production ML",
                ].map((tag, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 rounded-full bg-indigo/10 text-indigo text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo/20 via-navy-dark to-cyan/10" />
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo/20 rounded-full blur-[100px] animate-pulse-glow" />
        </div>
        
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl mb-6">
              Ready to build your own{" "}
              <span className="gradient-text-indigo">digital worker?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
              Let's talk about your niche, your audience, and how Qiko can help you create and launch your digital worker business.
            </p>
            <a href={onboardingUrl}>
              <Button
                size="lg"
                className="bg-gradient-to-r from-indigo to-cyan hover:opacity-90 text-white font-semibold px-6 sm:px-10 h-12 sm:h-14 text-base sm:text-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] glow-indigo"
              >
                Create my digital worker
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
