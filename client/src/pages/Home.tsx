"use client";

/*
 * DESIGN: Liquid Infrastructure - Fluid Premium Tech
 * Home Page: Premium SaaS landing with floating glass panels, gradient orbs, smooth animations
 * Sections: Hero, Why Custom LLMs, How it Works, Creator Story, Features, Who it's For, Final CTA
 */

import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ChatMockup from "@/components/ChatMockup";
import ChatbotHero from "@/components/ChatbotHero";
import abstractTechBg from "@/assets/images/abstract-tech-bg_cd990cc3.png";
import creatorWorkflow from "@/assets/images/creator-workflow_2e77fb02.png";
import { getOnboardingUrl } from "@/lib/urls";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Brain,
  ChevronRight,
  Clock,
  Code2,
  Database,
  Lock,
  MessageSquare,
  Monitor,
  Server,
  Shield,
  Sparkles,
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

export default function Home() {
  const [sessionId] = useState(() => Math.random().toString(36).substring(7));
  const onboardingUrl = getOnboardingUrl();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [sessionId]);


  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 sm:pt-32 lg:pt-40 pb-8 sm:pb-12 lg:pb-16 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={abstractTechBg}
            alt="Qiko AI digital worker platform interface with abstract technology background"
            fill
            className="object-cover opacity-40"
            sizes="100vw"
            priority
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
          
          {/* Floating Orbs */}
          <div className="absolute top-1/4 left-1/4 w-48 sm:w-80 lg:w-96 h-48 sm:h-80 lg:h-96 bg-indigo/20 rounded-full blur-[80px] sm:blur-[100px] animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-40 sm:w-64 lg:w-80 h-40 sm:h-64 lg:h-80 bg-cyan/15 rounded-full blur-[60px] sm:blur-[80px] animate-float-delayed" />
        </div>

        <div className="container relative z-10">
          <div className="flex flex-col items-center text-center">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="max-w-3xl mb-12 sm:mb-16 lg:mb-20"
            >
              <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-6xl leading-[1.1] mb-4 sm:mb-6">
                Build and sell your own{" "}
                <span className="gradient-text-indigo">digital worker.</span>
              </h1>

              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                You bring the niche expertise. Qiko handles models, GPUs and security so you can launch a production ready digital worker.
              </p>
            </motion.div>

            {/* Chatbot Hero Component */}
            <ChatbotHero />

            {/* Trust indicators - moved up */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-16 pt-12 border-t border-border/30"
            >
              <p className="text-sm text-muted-foreground mb-4">Trusted by creators in</p>
              <div className="flex flex-wrap gap-6 text-muted-foreground/60 justify-center">
                <span className="font-medium">Recruitment</span>
                <span className="font-medium">Travel</span>
                <span className="font-medium">Sales Training</span>
                <span className="font-medium">Consulting</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Custom LLMs Section */}
      <section className="py-16 sm:py-20 lg:py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-navy-light/30 to-background" />
        
        <div className="container relative z-10">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-3xl mx-auto text-center mb-10 sm:mb-14 lg:mb-16"
          >
            <motion.span variants={fadeInUp} className="text-cyan font-medium text-sm uppercase tracking-wider">
              Why Digital Workers
            </motion.span>
            <motion.h2 variants={fadeInUp} className="font-display font-black text-3xl sm:text-4xl lg:text-5xl mt-4 mb-6">
              Generic AI is smart.{" "}
              <span className="gradient-text">Your digital worker is you.</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground leading-relaxed">
Deploy a digital worker in minutes. As your business grows, train custom models on your proprietary data and own your competitive advantage.
            </motion.p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              {
                icon: Target,
                title: "Accurate",
                description: "Grounded in your own data, decisions, and judgment—not generic training data.",
              },
              {
                icon: Zap,
                title: "Low Latency",
                description: "Optimised for your specific use case instead of generic everything-models.",
              },
              {
                icon: Lock,
                title: "Secure & Private",
                description: "Data stays in a dedicated environment; on-prem or VPC deployments available.",
              },
              {
                icon: Users,
                title: "On-Brand",
                description: "Tone, style, and behaviour that match you or your company perfectly.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="glass-card p-6 group hover:border-indigo/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo/20 to-cyan/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-6 h-6 text-cyan" />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How Qiko Works Section */}
      <section id="how-it-works" className="py-16 sm:py-20 lg:py-24 relative">
        <div className="container relative z-10">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-10 sm:mb-14 lg:mb-16"
          >
            <motion.span variants={fadeInUp} className="text-cyan font-medium text-sm uppercase tracking-wider">
              How It Works
            </motion.span>
            <motion.h2 variants={fadeInUp} className="font-display font-black text-3xl sm:text-4xl lg:text-5xl mt-4 mb-6">
              From idea to revenue-ready digital worker
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Four simple steps to launch your AI-powered digital worker and start earning.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-10 sm:mb-14 lg:mb-16"
          >
            <Image
              src={creatorWorkflow}
              alt="Qiko creator workflow for building and selling AI digital workers"
              width={creatorWorkflow.width}
              height={creatorWorkflow.height}
              className="w-full h-auto max-w-5xl mx-auto rounded-2xl"
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 90vw, 1024px"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8"
          >
            {[
              {
                step: "01",
                title: "Describe your digital worker",
                description: "Start in plain English. Tell Qiko what your worker should do, who it helps, and how it should behave.",
                icon: MessageSquare,
              },
              {
                step: "02",
                title: "Upload your expertise data",
                description: "Share documents, transcripts, decision logs, and knowledge. Qiko trains your worker on your unique expertise.",
                icon: Database,
              },
              {
                step: "03",
                title: "Qiko deploys with GPT-5",
                description: "We configure your worker with GPT-5, set up knowledge training, integrate APIs, and handle all infrastructure.",
                icon: Brain,
              },
              {
                step: "04",
                title: "Launch and earn",
                description: "We deploy your worker behind secure APIs and a hosted interface so you can sell access as a subscription.",
                icon: Sparkles,
              },
            ].map((item, index) => (
              <motion.div key={index} variants={fadeInUp} className="relative">
                <div className="glass-card p-6 h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-4xl font-display font-black text-indigo/30">{item.step}</span>
                    <div className="w-10 h-10 rounded-lg bg-indigo/10 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-indigo" />
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-lg mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ChevronRight className="w-6 h-6 text-indigo/40" />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Creator Story Section - Alex */}
      <section className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-dark via-background to-navy-light/20" />
        
        <div className="container relative z-10">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-10 sm:mb-14 lg:mb-16"
          >
            <motion.span variants={fadeInUp} className="text-cyan font-medium text-sm uppercase tracking-wider">
              Creator Success Story
            </motion.span>
            <motion.h2 variants={fadeInUp} className="font-display font-black text-3xl sm:text-4xl lg:text-5xl mt-4">
              Turn your niche expertise into a{" "}
              <span className="gradient-text-indigo">revenue-generating digital worker.</span>
            </motion.h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-stretch">
            {/* Left: Story */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="glass-card-strong p-5 sm:p-6 lg:p-8 h-full flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo to-cyan flex items-center justify-center">
                    <span className="font-display font-black text-white text-xl">A</span>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl">Alex</h3>
                    <p className="text-muted-foreground text-sm">French Villa Expert</p>
                  </div>
                </div>

                <p className="text-foreground leading-relaxed mb-6">
                  Alex has spent a decade curating the best French villas for high-end travellers. With Qiko, they described their ideal assistant in plain English, uploaded their villa notes, client preferences, and past recommendations, and let Qiko handle the models and GPUs.
                </p>

                <p className="text-foreground leading-relaxed mb-8">
                  Alex now licenses their knowledge to users wanting to buy or rent a villa in France. They help them find the perfect property based on their unique and expert knowledge 24/7.
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: "Time to first model", value: "1 day" },
                    { label: "Response time", value: "Sub-second" },
                    { label: "Revenue model", value: "Per agency" },
                  ].map((metric, index) => (
                    <div key={index} className="text-center p-4 rounded-xl bg-white/5">
                      <p className="font-display font-bold text-lg text-cyan">{metric.value}</p>
                      <p className="text-muted-foreground text-xs mt-1">{metric.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-border/30">
                  <div className="flex flex-wrap gap-3">
                    <span className="px-3 py-1 rounded-full bg-indigo/10 text-indigo text-xs font-medium">Digital Twin</span>
                    <span className="px-3 py-1 rounded-full bg-cyan/10 text-cyan text-xs font-medium">Earn While You Sleep</span>
                    <span className="px-3 py-1 rounded-full bg-indigo/10 text-indigo text-xs font-medium">Full Control</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: Chat UI Mock */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <ChatMockup />
            </motion.div>
          </div>
        </div>
      </section>

      {/* What Qiko Handles Section */}
      <section className="py-16 sm:py-20 lg:py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-navy-light/20 to-background" />
        
        <div className="container relative z-10">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-10 sm:mb-14 lg:mb-16"
          >
            <motion.span variants={fadeInUp} className="text-cyan font-medium text-sm uppercase tracking-wider">
              We Do The Hard Work
            </motion.span>
            <motion.h2 variants={fadeInUp} className="font-display font-black text-3xl sm:text-4xl lg:text-5xl mt-4 mb-6">
              What Qiko handles for you
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Qiko is everything between your expertise and a production-ready LLM business—handled for you.
            </motion.p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              {
                icon: Brain,
                title: "Model Selection & Optimisation",
                description: "Best-fit base AI models (e.g. Claude, GPT, or custom models such as Llama, Mistral) sized to your use case, not over- or under-provisioned.",
              },
              {
                icon: Server,
                title: "GPU & Infra Orchestration",
                description: "Automatic allocation of GPU capacity via partners, with monitoring and scaling baked in.",
              },
              {
                icon: Database,
                title: "Data Pipelines & RAG",
                description: "We design retrieval and training pipelines so your model can use your documents and systems reliably.",
              },
              {
                icon: Shield,
                title: "Security & Isolation",
                description: "Isolated deployments, encryption, and optional on-prem / private cloud setups for strict compliance.",
              },
              {
                icon: Code2,
                title: "APIs & Integration",
                description: "Your model ships with documented APIs and webhooks so you can embed it into your app from day one.",
              },
              {
                icon: Monitor,
                title: "Monitoring & Iteration",
                description: "We track performance and feedback so your digital twin gets sharper over time.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="glass-card p-6 group hover:border-indigo/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-navy-light to-navy flex items-center justify-center mb-4 border border-indigo/20 group-hover:border-indigo/40 transition-colors">
                  <item.icon className="w-6 h-6 text-indigo" />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Who Qiko Is For Section */}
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
              Built For Creators
            </motion.span>
            <motion.h2 variants={fadeInUp} className="font-display font-black text-3xl sm:text-4xl lg:text-5xl mt-4 mb-6">
              Who Qiko is for
            </motion.h2>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto"
          >
            {[
              {
                icon: Users,
                title: "Recruiters",
                description: "Who want an AI that screens and pitches like they do.",
              },
              {
                icon: Sparkles,
                title: "Travel & Lifestyle Experts",
                description: "Who want an assistant that knows their taste.",
              },
              {
                icon: Target,
                title: "Sales Trainers",
                description: "Who want an AI that coaches reps in their methodology.",
              },
              {
                icon: Clock,
                title: "Niche Consultants",
                description: "Who want to package their knowledge as a subscription.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="glass-card p-6 flex items-start gap-4 group hover:border-cyan/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-cyan/10 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan/20 transition-colors">
                  <item.icon className="w-6 h-6 text-cyan" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg mb-1">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>


        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo/20 via-navy-dark to-cyan/10" />
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo/20 rounded-full blur-[120px] animate-pulse-glow" />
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
              Ready to build your{" "}
              <span className="gradient-text-indigo">digital worker?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
              Tell Qiko what you do. We'll design, deploy, and host your digital worker so you can start selling it.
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
