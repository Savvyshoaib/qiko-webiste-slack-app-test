"use client";

/*
 * DESIGN: Liquid Infrastructure - Fluid Premium Tech
 * Enterprise page: Simple, clean, matches existing aesthetic
 * Single-page description with form at bottom
 */

import Image from 'next/image';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { AlertCircle, Brain, CheckCircle2, Headset, Loader2, Server, Zap } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getApiUrl } from '@/lib/api';
import abstractTechBg from '@/assets/images/abstract-tech-bg_cd990cc3.png';

export default function Enterprise() {
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    companySize: '',
    useCase: '',
    budget: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const nextValue = name === 'phone'
      ? value.replace(/[^\d+]/g, '').replace(/(?!^)\+/g, '')
      : value;
    setFormData(prev => ({ ...prev, [name]: nextValue }));
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validate required fields
    if (
      !formData.companyName ||
      !formData.contactName ||
      !formData.email ||
      !formData.phone ||
      !formData.companySize ||
      !formData.budget ||
      !formData.useCase
    ) {
      setError('Please fill in all required fields');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      return;
    }

    if (formData.phone) {
      const phoneRegex = /^\+?\d+$/;
      if (!phoneRegex.test(formData.phone)) {
        setError('Phone number can contain only digits and an optional leading +');
        return;
      }
    }

    try {
      setIsSubmitting(true);
      const payload = {
        company_name: formData.companyName,
        contact_name: formData.contactName,
        email: formData.email,
        phone: formData.phone || undefined,
        company_size: formData.companySize || undefined,
        budget_range: formData.budget || undefined,
        requirements: formData.useCase || undefined,
      };
      const response = await fetch(getApiUrl('/api/avatar/enterprise'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Failed to submit form. Please try again.');
      }

      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          companyName: '',
          contactName: '',
          email: '',
          phone: '',
          companySize: '',
          useCase: '',
          budget: '',
        });
      }, 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background pt-24 sm:pt-28 lg:pt-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-6 flex justify-center">
            <div className="w-16 h-16 bg-gradient-to-br from-indigo to-cyan rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">Thank you!</h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            We've received your inquiry. Our team will contact you within 24 hours to discuss your enterprise needs.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Image
          src={abstractTechBg}
          alt=""
          fill
          className="object-cover opacity-40"
          sizes="100vw"
          priority
          fetchPriority="high"
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
        
        {/* Floating Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo/20 rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan/15 rounded-full blur-[80px] animate-float-delayed" />
      </div>

      {/* Hero — matches About page header (typography, spacing, centering, breakpoints) */}
      <section className="relative z-10 pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 lg:pb-24 overflow-hidden">
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-cyan font-medium text-sm uppercase tracking-wider">Enterprise</span>
            <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl leading-[1.1] mt-3 sm:mt-4 mb-4 sm:mb-6">
              Enterprise digital workers
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground leading-relaxed">
              Enterprise customers often discover they need custom models trained on their unique data. We offer enterprise packages with dedicated implementation, custom training, and full IP ownership of their AI models.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="relative z-10 container pb-14 sm:pb-16 lg:pb-20">
        <div className="max-w-4xl mx-auto">
          {/* Services Grid — same card pattern as Home "Why Digital Workers" (Accurate, etc.) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 sm:mb-14 lg:mb-16">
            {[
              {
                icon: Brain,
                title: 'Custom Digital Workers',
                description:
                  'Build digital workers trained on your proprietary data. Full control over architecture, training, and deployment.',
              },
              {
                icon: Server,
                title: 'On-Premise & Hybrid Deployment',
                description:
                  'Deploy your digital workers on your infrastructure. On-premise, cloud, or hybrid—we build workers that work anywhere, giving you complete control and data sovereignty.',
              },
              {
                icon: Zap,
                title: 'Scalable Deployment',
                description:
                  'From proof-of-concept to production. Auto-scaling infrastructure with high availability and reliability.',
              },
              {
                icon: Headset,
                title: 'Expert Support',
                description:
                  'Dedicated account manager and 24/7 technical support from our AI specialists.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="glass-card p-6 group hover:border-indigo/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo/20 to-cyan/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-6 h-6 text-cyan" aria-hidden />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="border border-border rounded-lg glass-card p-5 sm:p-6 lg:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-5 sm:mb-6">Get Started</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                  <span className="text-red-500 text-sm">{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Company Name *</label>
                  <Input
                    type="text"
                    name="companyName"
                    placeholder="Your company"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    className="w-full"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Contact Name *</label>
                  <Input
                    type="text"
                    name="contactName"
                    placeholder="Your name"
                    value={formData.contactName}
                    onChange={handleInputChange}
                    className="w-full"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email *</label>
                  <Input
                    type="email"
                    name="email"
                    placeholder="your@company.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Phone *</label>
                  <Input
                    type="tel"
                    name="phone"
                    placeholder="+15550000000"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full"
                    inputMode="tel"
                    pattern="^\+?\d+$"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Company Size *</label>
                  <Input
                    type="text"
                    name="companySize"
                    placeholder="e.g., 50-200 employees"
                    value={formData.companySize}
                    onChange={handleInputChange}
                    className="w-full"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Budget Range *</label>
                  <Input
                    type="text"
                    name="budget"
                    placeholder="e.g., $50k-$100k"
                    value={formData.budget}
                    onChange={handleInputChange}
                    className="w-full"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Tell us about your digital worker needs *</label>
                <Textarea
                  name="useCase"
                  placeholder="Describe your requirements and goals..."
                  value={formData.useCase}
                  onChange={handleInputChange}
                  className="w-full min-h-24"
                  required
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-indigo to-indigo-light hover:opacity-90 text-white font-medium disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Get Started'
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
