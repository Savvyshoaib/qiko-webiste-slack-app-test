"use client";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { motion } from "framer-motion";

const EFFECTIVE_DATE = "June 17, 2026";

export default function SlackAppPrivacy() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      <section className="pt-28 sm:pt-32 pb-16">
        <div className="container max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-card p-6 sm:p-10 prose prose-invert prose-sm max-w-none"
          >
            <p className="text-xs uppercase tracking-widest text-muted-foreground not-prose mb-2">
              Privacy Policy
            </p>
            <h1 className="font-display font-black text-3xl mb-2 not-prose">Qikobot for Slack</h1>
            <p className="text-muted-foreground not-prose mb-8">Effective {EFFECTIVE_DATE}</p>

            <p>
              Qikobot is a Slack integration that connects your Slack workspace to the Qiko AI
              platform. This policy describes what data we process when you install and use
              Qikobot.
            </p>

            <h2>What we collect</h2>
            <ul>
              <li>
                <strong>Slack workspace install data</strong> — OAuth tokens and workspace metadata
                required to operate the bot (stored locally on the application server).
              </li>
              <li>
                <strong>Qiko session data</strong> — When you run <code>/qiko-login</code>, we store
                your Qiko API token and email linked to your Slack user ID. Passwords are sent to
                Qiko for authentication and are not stored by Qikobot.
              </li>
              <li>
                <strong>Messages you send to the bot</strong> — Content from slash commands,
                mentions, and DMs is forwarded to the Qiko API to generate responses.
              </li>
            </ul>

            <h2>How we use data</h2>
            <p>
              Data is used solely to authenticate you with Qiko, route messages to your selected AI
              worker, and post responses back to Slack. We do not sell your data.
            </p>

            <h2>Data storage</h2>
            <p>
              Slack installation records and Qiko session tokens are stored in encrypted server
              files on the hosting environment running this Next.js application. Message content is
              processed via the Qiko API according to Qiko&apos;s own privacy terms.
            </p>

            <h2>Third parties</h2>
            <ul>
              <li>
                <strong>Slack</strong> — hosts the client where you interact with Qikobot.
              </li>
              <li>
                <strong>Qiko</strong> — provides authentication, worker management, and AI responses.
              </li>
            </ul>

            <h2>Your choices</h2>
            <p>
              Run <code>/qiko-logout</code> to remove your Qiko session from this workspace. Uninstall
              the app from your Slack workspace to revoke OAuth access. Contact your workspace admin
              for workspace-level removal.
            </p>

            <h2>Contact</h2>
            <p>
              Questions about this policy? Visit{" "}
              <Link href="/contact" className="text-cyan hover:underline">
                our contact page
              </Link>{" "}
              or return to the{" "}
              <Link href="/slack-app" className="text-cyan hover:underline">
                Qikobot landing page
              </Link>
              .
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
