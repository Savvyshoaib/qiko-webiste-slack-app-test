import { publicProcedure, router } from "../_core/trpc";
import { z } from "zod";
import { verifyEmailToken } from "../db";

export const emailRouter = router({
  // Public endpoint to verify email tokens
  verify: publicProcedure
    .input(z.object({ token: z.string() }))
    .mutation(async ({ input }) => {
      try {
        const leadId = await verifyEmailToken(input.token);
        return {
          success: true,
          message: "Email verified successfully",
          leadId,
        };
      } catch (error) {
        console.error("[Email] Failed to verify token:", error);
        const errorMessage = error instanceof Error ? error.message : "Unknown error";
        throw new Error(errorMessage);
      }
    }),
});
