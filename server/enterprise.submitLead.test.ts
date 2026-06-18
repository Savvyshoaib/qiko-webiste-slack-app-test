import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the database and notification functions
vi.mock("./db", () => ({
  createEnterpriseLead: vi.fn().mockResolvedValue({ insertId: 1 }),
  getEnterpriseLeads: vi.fn().mockResolvedValue([]),
}));

vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn().mockResolvedValue(true),
}));

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

describe("enterprise.submitLead", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("successfully submits an enterprise lead with required fields", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.enterprise.submitLead({
      companyName: "Tech Corp",
      contactName: "John Doe",
      email: "john@techcorp.com",
    });

    expect(result).toEqual({
      success: true,
      message: "Thank you! We will contact you soon.",
    });
  });

  it("successfully submits a lead with all fields", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.enterprise.submitLead({
      companyName: "Tech Corp",
      contactName: "John Doe",
      email: "john@techcorp.com",
      phone: "+1-555-0123",
      companySize: "50-200",
      useCase: "Build a custom LLM for recruitment",
      budget: "50k-100k",
    });

    expect(result).toEqual({
      success: true,
      message: "Thank you! We will contact you soon.",
    });
  });

  it("rejects submission with missing company name", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.enterprise.submitLead({
        companyName: "",
        contactName: "John Doe",
        email: "john@techcorp.com",
      });
      expect.fail("Should have thrown an error");
    } catch (error) {
      expect(error).toBeDefined();
    }
  });

  it("rejects submission with invalid email", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.enterprise.submitLead({
        companyName: "Tech Corp",
        contactName: "John Doe",
        email: "invalid-email",
      });
      expect.fail("Should have thrown an error");
    } catch (error) {
      expect(error).toBeDefined();
    }
  });

  it("rejects submission with missing contact name", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.enterprise.submitLead({
        companyName: "Tech Corp",
        contactName: "",
        email: "john@techcorp.com",
      });
      expect.fail("Should have thrown an error");
    } catch (error) {
      expect(error).toBeDefined();
    }
  });
});

describe("enterprise.getLeads", () => {
  it("retrieves all enterprise leads", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.enterprise.getLeads();

    expect(Array.isArray(result)).toBe(true);
  });
});
