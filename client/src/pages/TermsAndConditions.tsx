"use client";

/*
 * DESIGN: Liquid Infrastructure - Fluid Premium Tech
 * Terms and Conditions Page
 */

import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";

export default function TermsAndConditions() {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="py-16 border-b border-border/30">
          <div className="container">
            <Link href="/" className="inline-flex items-center gap-2 text-cyan hover:text-cyan/80 transition-colors mb-6">
              <ArrowLeft className="w-4 h-4" />
              Back to home
            </Link>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="font-display font-black text-4xl sm:text-5xl mb-4">
                Terms and Conditions
              </h1>
              <p className="text-muted-foreground">
                Last updated: January 2026
              </p>
            </motion.div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16">
          <div className="container max-w-3xl">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8 text-foreground"
            >
              {/* 1. Acceptance of Terms */}
              <div>
                <h2 className="font-display font-bold text-2xl mb-4">
                  1. Acceptance of Terms
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  By accessing and using Qiko, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
              </div>

              {/* 2. Use License */}
              <div>
                <h2 className="font-display font-bold text-2xl mb-4">
                  2. Use License
                </h2>
                <p className="leading-relaxed text-muted-foreground mb-4">
                  Permission is granted to temporarily download one copy of the materials (information or software) on Qiko for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                </p>
                <ul className="space-y-2 text-muted-foreground list-disc list-inside">
                  <li>Modifying or copying the materials</li>
                  <li>Using the materials for any commercial purpose or for any public display</li>
                  <li>Attempting to decompile or reverse engineer any software contained on Qiko</li>
                  <li>Removing any copyright or other proprietary notations from the materials</li>
                  <li>Transferring the materials to another person or "mirroring" the materials on any other server</li>
                </ul>
              </div>

              {/* 3. Disclaimer */}
              <div>
                <h2 className="font-display font-bold text-2xl mb-4">
                  3. Disclaimer
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  The materials on Qiko are provided on an 'as is' basis. Qiko makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                </p>
              </div>

              {/* 4. Limitations */}
              <div>
                <h2 className="font-display font-bold text-2xl mb-4">
                  4. Limitations
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  In no event shall Qiko or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Qiko, even if Qiko or an authorized representative has been notified orally or in writing of the possibility of such damage.
                </p>
              </div>

              {/* 5. Accuracy of Materials */}
              <div>
                <h2 className="font-display font-bold text-2xl mb-4">
                  5. Accuracy of Materials
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  The materials appearing on Qiko could include technical, typographical, or photographic errors. Qiko does not warrant that any of the materials on its website are accurate, complete, or current. Qiko may make changes to the materials contained on its website at any time without notice.
                </p>
              </div>

              {/* 6. Materials and Content */}
              <div>
                <h2 className="font-display font-bold text-2xl mb-4">
                  6. Materials and Content
                </h2>
                <p className="leading-relaxed text-muted-foreground mb-4">
                  The materials on Qiko are protected by copyright law and are owned or controlled by Qiko or the party credited as the material provider. You may not reproduce, republish, modify, or distribute any content without explicit permission from Qiko.
                </p>
                <p className="leading-relaxed text-muted-foreground">
                  By submitting content to Qiko (including LLM briefs, expertise data, or other materials), you grant Qiko a worldwide, non-exclusive, royalty-free license to use, reproduce, modify, and distribute such content for the purpose of providing and improving our services.
                </p>
              </div>

              {/* 7. User Submissions */}
              <div>
                <h2 className="font-display font-bold text-2xl mb-4">
                  7. User Submissions
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  You represent and warrant that any information you submit to Qiko is accurate, complete, and does not infringe upon any third-party rights. You are solely responsible for the content you submit, including any expertise data, documents, or other materials used to train your custom LLM.
                </p>
              </div>

              {/* 8. Limitation of Liability */}
              <div>
                <h2 className="font-display font-bold text-2xl mb-4">
                  8. Limitation of Liability
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  In no case shall Qiko, its directors, officers, or agents be liable to you for any direct, indirect, incidental, special, punitive, or consequential damages arising out of your use of or inability to use the website or services, even if Qiko has been advised of the possibility of such damages.
                </p>
              </div>

              {/* 9. Revisions and Errata */}
              <div>
                <h2 className="font-display font-bold text-2xl mb-4">
                  9. Revisions and Errata
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  The materials appearing on Qiko may include errors or inaccuracies. Qiko does not commit to updating such materials. Qiko may make changes to the materials contained on its website at any time without notice. Qiko does not, however, make any commitment to update the materials.
                </p>
              </div>

              {/* 10. Links */}
              <div>
                <h2 className="font-display font-bold text-2xl mb-4">
                  10. Links
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  Qiko has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Qiko of the site. Use of any such linked website is at the user's own risk.
                </p>
              </div>

              {/* 11. Modifications */}
              <div>
                <h2 className="font-display font-bold text-2xl mb-4">
                  11. Modifications
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  Qiko may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
                </p>
              </div>

              {/* 12. Governing Law */}
              <div>
                <h2 className="font-display font-bold text-2xl mb-4">
                  12. Governing Law
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction in which Qiko operates, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
                </p>
              </div>

              {/* 13. Contact Information */}
              <div>
                <h2 className="font-display font-bold text-2xl mb-4">
                  13. Contact Information
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  If you have any questions about these Terms and Conditions, please contact us at:
                </p>
                <div className="mt-4 p-4 bg-white/5 rounded-lg border border-white/10">
                  <p className="font-medium">Qiko</p>
                  <p className="text-sm text-muted-foreground">support@qiko.com</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
