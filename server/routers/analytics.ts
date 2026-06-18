import { router, adminProcedure, publicProcedure, dashboardProcedure } from "../_core/trpc";
import { z } from "zod";
import { trackEvent, getAnalyticsSummary, getEnterpriseLeadsWithVerification, createEmailVerificationToken, getCustomLlmCreators, getGeographicData, getDeviceStats, getTrafficSources, getUserJourneys, getConversionFunnel, getRecentActivity } from "../db";
import { notifyOwner } from "../_core/notification";
import { parseDeviceInfo, getGeoInfo, parseReferrer, getClientIp } from "../_core/analytics-utils";
import crypto from "crypto";

export const analyticsRouter = router({
  // Public endpoint for tracking events (page views, CTA clicks)
  trackEvent: publicProcedure
    .input(
      z.object({
        eventType: z.enum(["page_view", "cta_click", "form_submission"]),
        source: z.string(),
        sessionId: z.string().optional(),
        metadata: z.string().optional(),
        userAgent: z.string().optional(),
        referrer: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        // Extract client IP
        const ipAddress = getClientIp(ctx.req);
        
        // Parse device information
        const deviceInfo = input.userAgent ? parseDeviceInfo(input.userAgent) : {
          browser: 'Unknown',
          browserVersion: 'Unknown',
          os: 'Unknown',
          deviceType: 'desktop' as const,
        };
        
        // Get geolocation
        const geoInfo = getGeoInfo(ipAddress);
        
        // Parse referrer
        const referrerInfo = parseReferrer(input.referrer);
        
        await trackEvent({
          eventType: input.eventType,
          source: input.source,
          sessionId: input.sessionId,
          metadata: input.metadata,
          ipAddress,
          country: geoInfo.country,
          city: geoInfo.city,
          browser: deviceInfo.browser,
          browserVersion: deviceInfo.browserVersion,
          os: deviceInfo.os,
          deviceType: deviceInfo.deviceType,
          referrer: referrerInfo.referrer,
          referrerSource: referrerInfo.referrerSource,
        });
        return { success: true };
      } catch (error) {
        console.error("[Analytics] Failed to track event:", error);
        return { success: false };
      }
    }),

  // Admin endpoint to get analytics summary
  getSummary: dashboardProcedure.query(async () => {
    try {
      const summary = await getAnalyticsSummary();
      return summary;
    } catch (error) {
      console.error("[Analytics] Failed to get summary:", error);
      throw error;
    }
  }),

  // Admin endpoint to get all enterprise leads with verification status
  getLeads: dashboardProcedure.query(async () => {
    try {
      const leads = await getEnterpriseLeadsWithVerification();
      return leads;
    } catch (error) {
      console.error("[Analytics] Failed to get leads:", error);
      throw error;
    }
  }),

  // Admin endpoint to get all leads (enterprise + custom LLM creators) unified
  getAllLeads: dashboardProcedure.query(async () => {
    try {
      const enterpriseLeads = await getEnterpriseLeadsWithVerification();
      const creators = await getCustomLlmCreators();

      // Format both into a unified structure
      const unifiedLeads = [
        ...enterpriseLeads.map(lead => ({
          id: `enterprise-${lead.id}`,
          type: "enterprise" as const,
          name: lead.contactName,
          email: lead.email,
          phone: lead.phone,
          company: lead.companyName,
          description: lead.useCase,
          createdAt: lead.createdAt,
        })),
        ...creators.map(creator => ({
          id: `creator-${creator.id}`,
          type: "creator" as const,
          name: creator.creatorName,
          email: creator.email,
          phone: creator.phone,
          company: creator.assistantName,
          description: creator.whatItDoes,
          createdAt: creator.createdAt,
        })),
      ];

      return unifiedLeads.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } catch (error) {
      console.error("[Analytics] Failed to get all leads:", error);
      throw error;
    }
  }),

  // Admin endpoint to send verification email
  sendVerificationEmail: dashboardProcedure
    .input(
      z.object({
        email: z.string().email(),
        leadId: z.number(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const verificationToken = crypto.randomBytes(32).toString('hex');
        const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
        
        await createEmailVerificationToken({
          leadId: input.leadId,
          email: input.email,
          token: verificationToken,
          expiresAt,
          verified: 0,
        });
        
        return { success: true, token: verificationToken };
      } catch (error) {
        console.error("[Analytics] Failed to send verification email:", error);
        throw error;
      }
    }),

  // Admin endpoint for geographic data
  getGeographicData: dashboardProcedure.query(async () => {
    try {
      const data = await getGeographicData();
      return data;
    } catch (error) {
      console.error("[Analytics] Failed to get geographic data:", error);
      throw error;
    }
  }),

  // Admin endpoint for device stats
  getDeviceStats: dashboardProcedure.query(async () => {
    try {
      const stats = await getDeviceStats();
      return stats;
    } catch (error) {
      console.error("[Analytics] Failed to get device stats:", error);
      throw error;
    }
  }),

  // Admin endpoint for traffic sources
  getTrafficSources: dashboardProcedure.query(async () => {
    try {
      const sources = await getTrafficSources();
      return sources;
    } catch (error) {
      console.error("[Analytics] Failed to get traffic sources:", error);
      throw error;
    }
  }),

  // Admin endpoint for user journeys
  getUserJourneys: dashboardProcedure.query(async () => {
    try {
      const journeys = await getUserJourneys();
      return journeys;
    } catch (error) {
      console.error("[Analytics] Failed to get user journeys:", error);
      throw error;
    }
  }),

  // Admin endpoint for conversion funnel
  getConversionFunnel: dashboardProcedure.query(async () => {
    try {
      const funnel = await getConversionFunnel();
      return funnel;
    } catch (error) {
      console.error("[Analytics] Failed to get conversion funnel:", error);
      throw error;
    }
  }),

  // Admin endpoint for recent activity
  getRecentActivity: dashboardProcedure.query(async () => {
    try {
      const activity = await getRecentActivity(50);
      return activity;
    } catch (error) {
      console.error("[Analytics] Failed to get recent activity:", error);
      throw error;
    }
  }),
});
