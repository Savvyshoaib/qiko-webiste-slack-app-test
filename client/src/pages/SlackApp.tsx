"use client";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { getQikoAppUrl, getSlackInstallUrl } from "@/lib/slackUrls";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Hash,
  MessageSquare,
  Sparkles,
  Terminal,
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, ease: "easeOut" as const },
};

const commands = [
  { name: "/qiko-login", desc: "Sign in with your Qiko email and password (modal)." },
  { name: "/qiko-status", desc: "See if you are connected and when you linked your account." },
  { name: "/qiko-workers", desc: "List your ready Qiko workers (names only)." },
  { name: "/qiko-worker <name>", desc: "Set the active worker, e.g. Daniel Carter." },
  { name: "/qiko-chat <message>", desc: "Ask your active worker a question in the current channel." },
  { name: "/qiko-logout", desc: "Disconnect your Qiko session on this workspace." },
];

const steps = [
  {
    title: "Install Qikobot",
    body: "Click Add to Slack below and approve the app for your workspace.",
  },
  {
    title: "Open Qikobot in Slack",
    body: "Apps sidebar → Qikobot → Messages tab (DM chat works after login).",
  },
  {
    title: "Sign in",
    body: "Run /qiko-login and enter your Qiko email and password (same as the web app).",
  },
  {
    title: "Invite in channels",
    body: "In #your-channel, run /invite @Qikobot so mentions work there.",
  },
  {
    title: "Talk to Qiko",
    body: "Mention @Qikobot with your question. Use @Qikobot workers or @Qikobot worker 1 to switch workers.",
  },
];

const mentions = [
  "@Qikobot which expense is highest in February?",
  "@Qikobot workers",
  "@Qikobot worker Daniel Carter",
  "@Qikobot hi",
];

export default function SlackApp() {
  const installUrl = getSlackInstallUrl();
  const qikoAppUrl = getQikoAppUrl();

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      <section className="relative pt-28 sm:pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-1/4 w-72 h-72 bg-indigo/20 rounded-full blur-[80px] animate-float" />
          <div className="absolute top-32 right-1/4 w-64 h-64 bg-cyan/15 rounded-full blur-[80px] animate-float-slow" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />
        </div>

        <div className="container relative z-10 max-w-3xl">
          <motion.div {...fadeInUp} className="mb-10">
            <Link href="/" className="inline-flex items-center gap-2 mb-8 opacity-80 hover:opacity-100 transition-opacity">
              <Image
                src="/slack-app/qiko-logo.png"
                alt="Qiko"
                width={140}
                height={48}
                className="h-10 w-auto"
              />
            </Link>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 mb-5">
              <Sparkles className="w-3.5 h-3.5 text-cyan" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Qikobot for Slack
              </span>
            </div>

            <h1 className="font-display font-black text-3xl sm:text-5xl tracking-tight text-foreground mb-5">
              <span className="gradient-text-indigo">Qikobot</span> for Slack
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-2xl">
              Connect your Slack workspace to Qiko. Sign in once, then mention{" "}
              <strong className="text-foreground">@Qikobot</strong> in any channel — tables,
              lists, and answers format cleanly in Slack. Same workers as the Qiko web app.
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-8">
              <Button asChild size="lg" className="rounded-full px-6 bg-gradient-to-r from-indigo to-cyan text-white font-semibold">
                <a href={installUrl}>
                  Add to Slack
                  <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full border-white/10 bg-white/5">
                <a href={qikoAppUrl} target="_blank" rel="noopener noreferrer">
                  Open Qiko app
                </a>
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-4 max-w-lg">
              Install via <code className="rounded bg-white/5 px-1.5 py-0.5 text-foreground/80">/api/slack/install</code> only.
              Do not paste the OAuth redirect URL by itself.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-16">
        <div className="container max-w-3xl space-y-6">
          <motion.div {...fadeInUp} className="glass-card p-6 sm:p-8">
            <h2 className="font-display font-bold text-xl mb-6 flex items-center gap-2">
              <Bot className="w-5 h-5 text-indigo" />
              Getting started
            </h2>
            <ol className="space-y-5">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo/15 text-sm font-bold text-indigo">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-foreground">{step.title}</p>
                    <p className="text-sm text-muted-foreground mt-1">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>

          <motion.div {...fadeInUp} className="glass-card p-6 sm:p-8">
            <h2 className="font-display font-bold text-xl mb-2 flex items-center gap-2">
              <Hash className="w-5 h-5 text-cyan" />
              @Qikobot in channels
            </h2>
            <p className="text-sm text-muted-foreground mb-5">
              No long slash commands needed after login. Mention the bot like a teammate — replies
              use Slack-friendly tables and formatting.
            </p>
            <div className="space-y-2">
              {mentions.map((example) => (
                <div
                  key={example}
                  className="rounded-lg border border-white/8 bg-white/[0.03] px-4 py-3 text-sm font-mono text-foreground/90"
                >
                  {example}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...fadeInUp} className="glass-card p-6 sm:p-8">
            <h2 className="font-display font-bold text-xl mb-6 flex items-center gap-2">
              <Terminal className="w-5 h-5 text-indigo" />
              Slash commands (optional)
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {commands.map((cmd) => (
                <div
                  key={cmd.name}
                  className="rounded-xl border border-white/8 bg-white/[0.02] p-4"
                >
                  <p className="font-mono text-sm text-cyan mb-1">{cmd.name}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{cmd.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...fadeInUp} className="glass-card p-6 sm:p-8">
            <h2 className="font-display font-bold text-xl mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-indigo" />
              Tips
            </h2>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <strong className="text-foreground">First time only:</strong>{" "}
                <code className="rounded bg-white/5 px-1.5 py-0.5">/qiko-login</code> — then use{" "}
                <code className="rounded bg-white/5 px-1.5 py-0.5">@Qikobot</code> everywhere.
              </li>
              <li>Tables and summaries from Qiko render as proper Slack tables (not raw markdown pipes).</li>
              <li>
                Create or manage workers in the{" "}
                <a href={qikoAppUrl} className="text-cyan hover:underline" target="_blank" rel="noopener noreferrer">
                  Qiko web app
                </a>
                ; Slack chats with ready workers only.
              </li>
              <li>DM the Qikobot Messages tab anytime without mentioning the bot.</li>
            </ul>
          </motion.div>

          <p className="text-center text-sm text-muted-foreground pb-8">
            <Link href="/slack-app/privacy" className="text-cyan hover:underline">
              Privacy Policy
            </Link>
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
