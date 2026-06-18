"use client";

/*
 * DESIGN: Liquid Infrastructure - Fluid Premium Tech
 * Pricing Page: Marketing teaser for pricing with savings comparison
 */

import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { getOnboardingUrl } from "@/lib/urls";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useEffect } from "react";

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

export default function Pricing() {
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
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-indigo/20 to-cyan/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-cyan/10 to-indigo/20 rounded-full blur-3xl" />
        </div>

        <div className="container relative z-10">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.h1 variants={fadeInUp} className="font-display font-black text-3xl sm:text-5xl lg:text-6xl mb-4 sm:mb-6">
              Pricing that beats building it yourself.
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-base sm:text-lg lg:text-xl text-muted-foreground mb-6 sm:mb-8">
              Production-ready digital workers starting from <span className="text-cyan font-semibold">$49</span>.
            </motion.p>



            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={onboardingUrl} className="inline-block">
                <Button className="bg-gradient-to-r from-indigo to-cyan hover:opacity-90 text-white px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg">
                  Get early access
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
              <Link href="/" className="inline-block">
                <Button variant="outline" className="px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg">
                  Back to homepage
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Teaser Section */}
      <section className="py-16 relative">
        <div className="container">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-2xl mx-auto"
          >
            <motion.div variants={fadeInUp} className="glass-card-strong p-8 text-center gradient-border">
              <p className="font-display font-black text-4xl mb-4">
                From <span className="text-cyan">$49</span>
              </p>
              <p className="text-lg text-muted-foreground">
                Launch a production-ready digital worker without hiring a dev team.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Savings Comparison Section */}
      <section className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-dark via-background to-navy-light/10" />

        <div className="container relative z-10">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-5xl mx-auto"
          >
            <motion.div variants={fadeInUp} className="text-center mb-10 sm:mb-14 lg:mb-16">
              <h2 className="font-display font-black text-3xl sm:text-4xl mb-6">
              Get value, faster with Qiko
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Building and running your own AI worker can cost thousands in dev time, infra and GPUs. Qiko wraps that into a simple monthly price.
              </p>
            </motion.div>

            {/* Comparison Grid */}
            <div className="grid md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
              {/* Traditional Way */}
              <motion.div variants={fadeInUp} className="glass-card p-5 sm:p-6 lg:p-8">
                <h3 className="font-display font-bold text-2xl mb-6">Traditional way</h3>
                <ul className="space-y-4 mb-8">
                  {[
                  "Developer time to design, integrate and test – $3,000–$8,000+ upfront.",
                  "Infrastructure setup (cloud, security, pipelines) – $1,000–$5,000 plus ongoing maintenance.",
                  "Model hosting and GPUs – $200–$1,000+ per month, depending on traffic.",
                    "Monitoring, logging and scaling – continuous engineering time every month.",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-6 border-t border-border/30">
                  <p className="text-foreground font-semibold">
                    Typical cost: <span className="text-destructive">$5,000+ upfront</span> and hundreds per month to keep it running.
                  </p>
                </div>
              </motion.div>

              {/* With Qiko */}
              <motion.div variants={fadeInUp} className="glass-card-strong p-5 sm:p-6 lg:p-8 gradient-border">
                <h3 className="font-display font-bold text-2xl mb-6">With Qiko</h3>
                <ul className="space-y-4 mb-8">
                  {[
                    "No engineering team to hire or manage.",
                    "Infrastructure, GPUs and monitoring included.",
                    "Spin up a production-ready worker in days, not months.",
                    "Pricing starts from $49 for a digital worker, with advanced plans priced inside the app as you scale.",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-foreground">
                      <Check className="w-5 h-5 text-cyan mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-6 border-t border-border/30">
                  <p className="text-foreground font-semibold">
                    Typical cost: from <span className="text-cyan">$49</span> to launch and iterate, instead of thousands upfront.
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Reassurance Strip */}
      <section className="py-16 relative">
        <div className="container">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-4xl mx-auto"
          >
            <motion.div variants={fadeInUp} className="glass-card p-5 sm:p-6 lg:p-8">
              <div className="grid md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
                {[
                  {
                    title: "Cancel anytime",
                    description: "No long-term contracts or hidden fees.",
                  },
                  {
                    title: "Founder-friendly pricing",
                    description: "Early builders get special rates as we expand plans.",
                  },
                  {
                    title: "Pay for value",
                    description: "You only pay more when your workers are delivering value.",
                  },
                ].map((item, index) => (
                  <div key={index} className="text-center">
                    <h4 className="font-display font-bold text-lg mb-2">{item.title}</h4>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="py-16 sm:py-20 lg:py-24 relative">
        <div className="container">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-6xl mx-auto"
          >
            <motion.div variants={fadeInUp} className="text-center mb-10 sm:mb-14 lg:mb-16">
              <h2 className="font-display font-black text-3xl sm:text-4xl mb-6">
                Feature Comparison
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Choose the plan that fits your needs. Upgrade anytime as your workers scale.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="glass-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border/30">
                      <th className="text-left px-6 py-4 font-display font-bold text-foreground">Feature</th>
                      <th className="text-center px-6 py-4 font-display font-bold text-cyan">Premium</th>
                      <th className="text-center px-6 py-4 font-display font-bold text-cyan">Enterprise</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { feature: "Digital Workers", premium: "3", enterprise: "Custom / Scalable", highlight: true },
                      { feature: "Chats", premium: "Unlimited", enterprise: "Unlimited", highlight: false },
                      { feature: "Training Rules", premium: "Unlimited", enterprise: "Unlimited", highlight: true },
                      { feature: "Knowledge Base Auto-Learning", premium: "✓", enterprise: "✓", highlight: false },
                      { feature: "Custom Knowledge Training", premium: "✓", enterprise: "✓", highlight: true },
                      { feature: "Website Chat Embed", premium: "✓", enterprise: "✓", highlight: false },
                      { feature: "Voice Call Enablement", premium: "✓", enterprise: "✓", highlight: false },
                      { feature: "Calendly Integration", premium: "✓", enterprise: "✓", highlight: true },
                      { feature: "Custom Model Build (IP Owned)", premium: "✗", enterprise: "✓", highlight: false },
                      { feature: "Data Tagging & AI Pipeline", premium: "✗", enterprise: "✓", highlight: true },
                      { feature: "On-Prem Deployment", premium: "✗", enterprise: "✓", highlight: false },
                      { feature: "Full Model Export (GGUF)", premium: "✗", enterprise: "✓", highlight: true },
                      { feature: "Dedicated Account Manager", premium: "✗", enterprise: "✓", highlight: false },
                    ].map((row, index) => (
                      <tr key={index} className={`border-b border-border/20 ${
                        row.highlight ? 'bg-teal-500/10' : ''
                      }`}>
                        <td className="text-left px-6 py-4 font-medium text-foreground">{row.feature}</td>
                        <td className="text-center px-6 py-4 text-foreground">
                          {row.premium === "✓" ? (
                            <Check className="w-5 h-5 text-cyan mx-auto" />
                          ) : row.premium === "✗" ? (
                            <span className="text-muted-foreground">✗</span>
                          ) : (
                            row.premium
                          )}
                        </td>
                        <td className="text-center px-6 py-4 text-foreground">
                          {row.enterprise === "✓" ? (
                            <Check className="w-5 h-5 text-cyan mx-auto" />
                          ) : row.enterprise === "✗" ? (
                            <span className="text-muted-foreground">✗</span>
                          ) : (
                            row.enterprise
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/50 via-background to-background" />

        <div className="container relative z-10">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.h2 variants={fadeInUp} className="font-display font-black text-3xl sm:text-4xl mb-6">
              Ready to launch your AI worker?
            </motion.h2>

            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground mb-8">
              Start with a digital worker for $49. Upgrade as you grow.
            </motion.p>

            <motion.div variants={fadeInUp}>
              <a href={onboardingUrl} className="inline-block">
                <Button className="bg-gradient-to-r from-indigo to-cyan hover:opacity-90 text-white px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg">
                  Get early access
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
