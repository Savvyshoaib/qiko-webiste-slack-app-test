import { COOKIE_NAME } from "../shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { createEnterpriseLead, getEnterpriseLeads, createCustomLlmCreator, getCustomLlmCreators } from "./db";
import { notifyOwner } from "./_core/notification";
import { analyticsRouter } from "./routers/analytics";
import { emailRouter } from "./routers/email";
import { adminRouter } from "./routers/admin";


export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  analytics: analyticsRouter,
  email: emailRouter,
  admin: adminRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  enterprise: router({
    submitLead: publicProcedure
      .input(
        z.object({
          companyName: z.string().min(1, "Company name required"),
          contactName: z.string().min(1, "Contact name required"),
          email: z.string().email("Valid email required"),
          phone: z.string().optional(),
          companySize: z.string().optional(),
          useCase: z.string().optional(),
          budget: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        try {
          await createEnterpriseLead(input);
          await notifyOwner({
            title: "New Enterprise Lead",
            content: `${input.contactName} from ${input.companyName} submitted an enterprise inquiry.\n\nEmail: ${input.email}\nPhone: ${input.phone || "Not provided"}\nCompany Size: ${input.companySize || "Not specified"}\nUse Case: ${input.useCase || "Not specified"}\nBudget: ${input.budget || "Not specified"}`,
          });
          return { success: true, message: "Thank you! We will contact you soon." };
        } catch (error) {
          console.error("[Enterprise] Failed to submit lead:", error);
          throw new Error("Failed to submit lead");
        }
      }),
    getLeads: publicProcedure.query(async () => {
      try {
        const leads = await getEnterpriseLeads();
        return leads;
      } catch (error) {
        console.error("[Enterprise] Failed to fetch leads:", error);
        return [];
      }
    }),
  }),

  creators: router({
    submitCreator: publicProcedure
      .input(
        z.object({
          assistantName: z.string().min(1, "Assistant name required"),
          whatItDoes: z.string().min(1, "Description required"),
          creatorName: z.string().min(1, "Creator name required"),
          email: z.string().email("Valid email required"),
          phone: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        try {
          await createCustomLlmCreator(input);
          await notifyOwner({
            title: "New Custom LLM Creator",
            content: `${input.creatorName} submitted a custom LLM: ${input.assistantName}\n\nDescription: ${input.whatItDoes}\n\nEmail: ${input.email}\nPhone: ${input.phone || "Not provided"}`,
          });
          return { success: true, message: "Thank you! We will be in touch soon." };
        } catch (error) {
          console.error("[Creators] Failed to submit creator:", error);
          throw new Error("Failed to submit creator");
        }
      }),
    getCreators: publicProcedure.query(async () => {
      try {
        const creators = await getCustomLlmCreators();
        return creators;
      } catch (error) {
        console.error("[Creators] Failed to fetch creators:", error);
        return [];
      }
    }),
  }),
});

export type AppRouter = typeof appRouter;
