/*
 * DESIGN: Liquid Infrastructure - Fluid Premium Tech
 * Navbar: Glass effect with subtle backdrop blur, floating feel
 * Navigation links with smooth hover transitions
 */

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import qikoLogoWordmark from "@/assets/images/qiko-logo-wordmark_cbc628ce.png";
import { isQikoLoggedInFromCookie } from "@/lib/cookies";
import { getAppLoginUrl, getDashboardUrl, getOnboardingUrl } from "@/lib/urls";

export default function Navbar() {
  const location = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const onboardingUrl = getOnboardingUrl();
  const appLoginUrl = getAppLoginUrl();
  const dashboardUrl = getDashboardUrl();

  useEffect(() => {
    const sync = () => setLoggedIn(isQikoLoggedInFromCookie());
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  const getStartedClassName =
    "inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo to-cyan px-5 sm:px-6 py-2.5 text-sm font-semibold text-white shadow-[0_4px_24px_-4px_oklch(0.55_0.25_270/0.45),0_2px_16px_-4px_oklch(0.75_0.15_195/0.35)] transition-all duration-200 hover:shadow-[0_6px_32px_-4px_oklch(0.55_0.25_270/0.5),0_4px_20px_-4px_oklch(0.75_0.15_195/0.4)] hover:brightness-[1.06] active:scale-[0.98] active:brightness-100";

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/pricing", label: "Pricing" },
    { href: "/about", label: "About" },
    { href: "/enterprise", label: "Enterprise" },
  ];

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-3 sm:mx-4 mt-3 sm:mt-4 md:mx-8">
        <nav className="glass-card px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Image
              src={qikoLogoWordmark}
              alt="Go to Qiko homepage"
              width={qikoLogoWordmark.width}
              height={qikoLogoWordmark.height}
              className="h-8 sm:h-10 w-auto transition-all duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 140px, 180px"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative font-medium text-sm transition-colors duration-200 ${
                  location === link.href
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
                {location === link.href && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo to-cyan rounded-full"
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Auth CTAs: Dashboard when logged-in cookie = 1 (qiko_logged_in @ live, stage_logged_in @ stage); else Sign in + Get started */}
          <div className="hidden md:flex items-center gap-4">
            {loggedIn ? (
              <a href={dashboardUrl} className={getStartedClassName}>
                Dashboard
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
              </a>
            ) : (
              <>
                <a
                  href={appLoginUrl}
                  className="font-medium text-sm text-foreground hover:text-foreground/90 transition-colors"
                >
                  Sign in
                </a>
                <a href={onboardingUrl} className={getStartedClassName}>
                  Get started
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                </a>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-foreground"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-card mt-2 p-4 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-medium text-base py-2 ${
                    location === link.href
                      ? "text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              {loggedIn ? (
                <a
                  href={dashboardUrl}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`${getStartedClassName} w-full py-3 mt-1`}
                >
                  Dashboard
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                </a>
              ) : (
                <>
                  <a
                    href={appLoginUrl}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-medium text-base text-left text-foreground py-2 hover:text-foreground/90 transition-colors"
                  >
                    Sign in
                  </a>
                  <a
                    href={onboardingUrl}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`${getStartedClassName} w-full py-3 mt-1`}
                  >
                    Get started
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                  </a>
                </>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
