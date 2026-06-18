import { publicProcedure, router, adminProcedure } from "../_core/trpc";
import { z } from "zod";
import { getUserByEmail, updateUserCredentialsById, updateUserLastSignedInById } from "../db";
import { sdk } from "../_core/sdk";
import { getSessionCookieOptions } from "../_core/cookies";
import { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import bcrypt from "bcrypt";

export const adminRouter = router({
  // Admin login with email and password
  login: publicProcedure
    .input(z.object({ email: z.string().email(), password: z.string().min(1) }))
    .mutation(async ({ input, ctx }) => {
      try {
        console.log(`[Admin] Login attempt for ${input.email}`);
        
        // Find admin user by email
        let adminUser = await getUserByEmail(input.email);
        
        if (!adminUser || adminUser.role !== 'admin') {
          console.log(`[Admin] User not found or not admin: ${input.email}`);
          throw new Error("Invalid email or password");
        }

        // Check if user has a password set
        if (!adminUser.passwordHash) {
          console.log(`[Admin] User has no password set: ${input.email}`);
          throw new Error("Invalid email or password");
        }

        // Verify password
        const passwordValid = await bcrypt.compare(input.password, adminUser.passwordHash);
        if (!passwordValid) {
          console.log(`[Admin] Password mismatch for ${input.email}`);
          throw new Error("Invalid email or password");
        }

        console.log(`[Admin] Password verified for ${input.email}`);

        // Update last signed in
        await updateUserLastSignedInById(adminUser.id);

        // Create session token
        console.log(`[Admin] Creating session token for openId: ${adminUser.openId}`);
        const sessionToken = await sdk.createSessionToken(adminUser.openId, {
          name: adminUser.name || input.email,
          expiresInMs: ONE_YEAR_MS,
        });
        console.log(`[Admin] Session token created successfully`);

        // Set session cookie
        const cookieOptions = getSessionCookieOptions(ctx.req);
        console.log(`[Admin] Setting session cookie with options:`, cookieOptions);
        ctx.res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: ONE_YEAR_MS });
        console.log(`[Admin] Session cookie set: ${COOKIE_NAME}`);

        console.log(`[Admin] Successfully authenticated ${input.email}`);

        return {
          success: true,
          message: "Admin authenticated successfully",
        };
      } catch (error) {
        console.error("[Admin] Login failed:", error);
        const errorMessage = error instanceof Error ? error.message : "Login failed";
        throw new Error(errorMessage);
      }
    }),

  // Set or update admin password
  setPassword: adminProcedure
    .input(z.object({ password: z.string().min(8, "Password must be at least 8 characters") }))
    .mutation(async ({ input, ctx }) => {
      try {
        if (!ctx.user) throw new Error("Not authenticated");
        
        console.log(`[Admin] Setting password for ${ctx.user.email}`);
        
        // Hash the password
        const passwordHash = await bcrypt.hash(input.password, 10);

        // Update user with password hash
        await updateUserCredentialsById(ctx.user.id, passwordHash);

        console.log(`[Admin] Password set successfully for ${ctx.user.email}`);

        return {
          success: true,
          message: "Password set successfully",
        };
      } catch (error) {
        console.error("[Admin] Failed to set password:", error);
        const errorMessage = error instanceof Error ? error.message : "Failed to set password";
        throw new Error(errorMessage);
      }
    }),

  // Check if user is admin (protected endpoint)
  isAdmin: adminProcedure.query(async ({ ctx }) => {
    return {
      isAdmin: ctx.user?.role === "admin",
      user: ctx.user,
    };
  }),
});
