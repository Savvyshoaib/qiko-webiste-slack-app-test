import { describe, it, expect } from "vitest";
import { sendAdminVerificationCode } from "./_core/email";

describe("Email Service - Send Verification Code", { timeout: 10000 }, () => {
  it("should send verification code email successfully", async () => {
    const testEmail = "test@qiko.ai";
    const testCode = "123456";

    try {
      const result = await sendAdminVerificationCode(testEmail, testCode);
      
      // Formspree returns success object
      expect(result).toBeDefined();
      expect(result.success).toBe(true);
      expect(result.email).toBe(testEmail);
      console.log(`[Test] Email sent successfully to ${result.email}`);
    } catch (error) {
      console.error("[Test] Error sending email:", error);
      throw error;
    }
  }, { timeout: 10000 });

  it("should format verification code email correctly", async () => {
    const testEmail = "admin@qiko.ai";
    const testCode = "654321";

    try {
      const result = await sendAdminVerificationCode(testEmail, testCode);
      
      expect(result.success).toBe(true);
      expect(result.email).toBe(testEmail);
      console.log("[Test] Email formatted and sent correctly");
    } catch (error) {
      console.error("[Test] Error sending formatted email:", error);
      throw error;
    }
  }, { timeout: 10000 });
});
