# Qiko Landing Page - Project TODO

## Completed Features
- [x] Basic landing page with Home, Pricing, About pages
- [x] Enterprise page with contact form
- [x] Navbar with navigation and logo
- [x] Footer with links
- [x] SEO optimization (meta tags, alt text)
- [x] Gender-neutral naming (Alex instead of Hannah)
- [x] Full-stack upgrade with backend and database
- [x] Enterprise lead form submission to database
- [x] Email notifications to edward.long10@gmail.com

## In Progress
- [x] Website analytics tracking (page views, CTA clicks)
- [x] Protected admin dashboard with traffic metrics
- [x] Lead list with verification status
- [x] Email verification flow for enterprise leads

## Planned Features
- [ ] Admin dashboard with charts and metrics
- [ ] Lead export functionality
- [ ] Automated follow-up email sequences
- [ ] LLM deployment integration
- [ ] Visitor analytics dashboard

## Admin Portal (Complete)
- [x] Admin login page with magic link authentication at /admin/login
- [x] Admin magic link verification system
- [x] Protected dashboard access (admin-only)
- [x] Admin user management in database

## Bug Fixes
- [x] Send verification codes via email (now using Formspree)
- [x] Fixed admin login verification code input hanging issue

## Admin Session Authentication (Complete)
- [x] Admin session authentication with JWT tokens
- [x] Dashboard access control for authenticated admins
- [x] Session cookie creation after verification

## Critical Bugs (Fixed)
- [x] Dashboard redirects authenticated admins back to home page
- [x] Session not persisting after admin login verification
- [x] Implemented localStorage-based admin authentication as fallback


## Current Issues (Fixed)
- [x] Fix "You do not have required permission" error on dashboard analytics
- [x] Fix "Invalid code" error on magic link verification


## Unified Dashboard (Complete)
- [x] Remove email verification flow from enterprise leads
- [x] Add custom LLM creators to admin dashboard
- [x] Create unified leads view (enterprise + creators)
- [x] Updated CreateLLM form to save to database


## Current Issues (Fixed)
- [x] Analytics numbers not updating in admin dashboard on published site
  - Added auto-refresh every 30 seconds
  - Added manual refresh button
  - Data now updates in real-time


## Bugs (Fixed)
- [x] Form submission count shows 14 but only 2 actual forms in database
  - Changed to count actual leads instead of analytics events


## New Features (Complete)
- [x] Add Independent Viewers metric to dashboard top row
  - Counts unique visitors based on sessionId
  - Displays alongside Page Views, CTA Clicks, and Form Submissions

## Current Work (Complete)
- [x] Fix Page Views to count all analytics events (not unique)
- [x] Fix Unique Users to count distinct sessionIds
- [x] Rename "Independent Viewers" to "Unique Users"
- [x] Reorder metrics: Unique Users, Page Views, CTA Clicks, Form Submissions
  - Updated getAnalyticsSummary to return totalUniqueUsers
  - Page Views now counts all page_view events
  - Unique Users counts distinct sessionIds from all events
  - Dashboard reordered with Unique Users first


## Current Issues (Fixed)
- [x] Fix dashboard permission error (10002) when accessing /dashboard with admin session
  - Fixed by adding sessionCheckComplete state to wait for localStorage check
  - Queries now only enabled after admin session is verified
  - Added debug logging to tRPC client and dashboardProcedure
  - Express header check handles both lowercase and uppercase header names


## Advanced Analytics Features (Complete)
- [x] Update analytics schema to capture geolocation, device, browser, referrer data
- [x] Implement IP geolocation and device detection
- [x] Create backend analytics endpoints for new data
- [x] Build geographic heatmap component
- [x] Build device & browser stats component
- [x] Build traffic sources component
- [x] Build real-time activity feed
- [x] Build conversion funnel visualization
- [x] Integrate all analytics into Dashboard
- [x] Test all analytics features


## Dashboard Layout Optimization (Complete)
- [x] Reduce chart heights and optimize component sizes
  - Reduced chart heights from 300px to 200-250px
  - Reduced pie chart radii for more compact display
  - Reduced conversion rate cards padding and font sizes
- [x] Reorganize layout: metrics → leads table → analytics charts
  - Moved All Leads table directly under top 4 metrics
  - Advanced Analytics section now appears after leads
  - Creates better information hierarchy
- [x] Make design more compact and professional
  - All tests passing (19/19)
  - Responsive layout maintained


## Current Issues (Fixed)
- [x] Fix permission error (10002) on dashboard - new analytics queries not respecting session check
  - Added retry logic for all analytics queries to retry on permission errors
  - Queries now properly wait for sessionCheckComplete before running
  - Added TRPCClientError import for proper error type checking
  - Retry up to 3 times on FORBIDDEN errors to ensure header is properly sent


## Sales CRM Foundation (Complete)
- [x] Update database schema for CRM leads, enrichment data, and AI use cases
- [x] Create backend CRM router with lead CRUD endpoints
- [x] Fix TypeScript errors and register CRM router with tRPC
- [x] Build CRM lead list page UI with basic table
- [x] Add CRM menu item to admin dashboard navigation
- [x] Test CRM functionality end-to-end (all 19 tests passing)
- [x] Register /crm route in App.tsx for page accessibility
- [ ] (Future) Build CRM lead detail page with enrichment panel
- [ ] (Future) Add AI enrichment system
- [ ] (Future) Add AI use case filtering and visualization


## Digital Workers Product Update (Complete)
- [x] Update hero headline to "Build and sell your own digital worker."
- [x] Update hero subheadline about digital workers with GPT-5
- [x] Change CTA button text to "Create my Digital Worker"
- [x] Update pricing table with Digital Workers features
- [x] Remove Rapid Q&A from features
- [x] Update Premium plan to 10 Digital Workers
- [x] Update feature descriptions to reflect Digital Workers
- [x] Mark Custom LLM as "Coming Soon" feature
- [x] Update "Why Digital Workers" section content
- [x] Update "How It Works" section for Digital Workers workflow
- [x] Test all changes and verify accuracy (19/19 tests passing)
- [x] Save checkpoint with product update

## Content Updates - Pricing & About Pages (Complete)
- [x] Fix corrupted Pricing page structure from failed sed edits
- [x] Update Pricing page: starting from $49 (removed $20/month)
- [x] Update Pricing page: Premium plan = 3 Digital Workers (changed from 10)
- [x] Update Pricing page: all costs in USD ($) only
- [x] Update Pricing page: "Get early access" buttons link to https://app.qiko.ai/onboarding
- [x] Update About page hero: "scalable digital workers" instead of "scalable AI"
- [x] Update About page mission: reference "digital workers" throughout
- [x] Update About page philosophy: "Why digital workers matter" section
- [x] Update About page process: all 5 steps reference "digital worker"
- [x] Update About page CTA: "Ready to build your own digital worker?"
- [x] Update About page button: "Create my Digital Worker" linking to onboarding
- [x] All 19 tests passing
- [x] Zero TypeScript errors

## Enterprise Page Updates (Complete)
- [x] Update Enterprise page title: "Enterprise Digital Workers"
- [x] Update Enterprise page hero description to reference "digital workers"
- [x] Update "Custom LLM Models" card → "Custom Digital Workers"
- [x] Update "On-Premise & Hybrid Deployment" card to reference "digital workers"
- [x] Update "Scalable Deployment" description
- [x] Update "Why Choose Qiko" section to reference "digital workers"
- [x] Update form label: "Tell us about your digital worker needs"
- [x] Update submit button text: "Request Enterprise Demo" → "Get Started"
- [x] All 19 tests passing
- [x] Zero TypeScript errors

## Hero Section Redesign - Chatbot Interface (Complete)
- [x] Create ChatbotHero component with interactive interface
- [x] Implement animated cycling placeholder text
- [x] Add placeholder examples: real estate agent, market researcher, sales trainer, consultant, recruiter, travel specialist
- [x] Add typing/deleting animation effect for placeholders
- [x] Add plus button with cyan border on the left
- [x] Add "Start Building" button with gradient on the right
- [x] Implement redirect to https://app.qiko.ai/onboarding
- [x] Use website color scheme (indigo/cyan)
- [x] Remove yellow decorative corner elements
- [x] Remove "No credit card required..." text
- [x] Keep header and subheadline unchanged
- [x] Position trust indicators below chatbot
- [x] Match exact design from reference image
- [x] All 19 tests passing
- [x] Zero TypeScript errors

## Spacing Adjustments (Complete)
- [x] Increase space between header and headline (mb-12 → mb-20)
- [x] Increase space between navbar and headline (pt-24 → pt-40)
- [x] All 19 tests passing

## Mobile Optimization (Complete)
- [x] Responsive hero section padding (pt-20 sm:pt-32 lg:pt-40)
- [x] Responsive headline font sizes (text-3xl sm:text-4xl lg:text-6xl)
- [x] Responsive subheadline text size (text-base sm:text-lg)
- [x] Responsive spacing between elements (mb-12 sm:mb-16 lg:mb-20)
- [x] Responsive floating orbs sizing and blur effects
- [x] Mobile-first chatbot hero layout (flex-col on mobile, flex-row on desktop)
- [x] Responsive button sizes and padding
- [x] Responsive icon sizes
- [x] All 19 tests passing

## Current Session - Fresh Copy
- [x] Determine user's next steps for this copy
- [x] Create checkpoint for deployment
- [ ] Publish to live domain
