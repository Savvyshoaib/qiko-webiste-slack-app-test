type Role = "user" | "admin";

export type User = {
  id: number;
  openId: string;
  name: string | null;
  email: string | null;
  loginMethod: string | null;
  lastSignedIn: Date | null;
  role: Role;
  passwordHash: string | null;
};

export type InsertUser = {
  openId: string;
  name?: string | null;
  email?: string | null;
  loginMethod?: string | null;
  lastSignedIn?: Date | null;
  role?: Role;
  passwordHash?: string | null;
};

export type InsertEnterpriseLead = {
  companyName: string;
  contactName: string;
  email: string;
  phone?: string;
  companySize?: string;
  useCase?: string;
  budget?: string;
};

export type EnterpriseLead = InsertEnterpriseLead & {
  id: number;
  emailVerified: number;
  createdAt: Date;
};

export type InsertAnalytics = {
  eventType: "page_view" | "cta_click" | "form_submission";
  source: string;
  sessionId?: string;
  metadata?: string;
  ipAddress?: string;
  country?: string;
  city?: string;
  browser?: string;
  browserVersion?: string;
  os?: string;
  deviceType?: "desktop" | "mobile" | "tablet";
  referrer?: string;
  referrerSource?: string;
};

type AnalyticsEvent = InsertAnalytics & {
  id: number;
  createdAt: Date;
};

export type InsertEmailVerificationToken = {
  leadId: number;
  email: string;
  token: string;
  expiresAt: Date;
  verified?: number;
};

type EmailVerificationToken = InsertEmailVerificationToken & {
  id: number;
  verified: number;
  verifiedAt?: Date;
  createdAt: Date;
};

export type InsertCustomLlmCreator = {
  assistantName: string;
  whatItDoes: string;
  creatorName: string;
  email: string;
  phone?: string;
};

type CustomLlmCreator = InsertCustomLlmCreator & {
  id: number;
  createdAt: Date;
};

const store = {
  users: [] as User[],
  enterpriseLeads: [] as EnterpriseLead[],
  analytics: [] as AnalyticsEvent[],
  emailTokens: [] as EmailVerificationToken[],
  creators: [] as CustomLlmCreator[],
};

const counters = {
  users: 1,
  enterpriseLeads: 1,
  analytics: 1,
  emailTokens: 1,
  creators: 1,
};

// Kept for compatibility with existing callers.
export async function getDb() {
  return null;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) throw new Error("User openId is required for upsert");
  const existing = store.users.find((item) => item.openId === user.openId);

  if (existing) {
    existing.name = user.name ?? existing.name;
    existing.email = user.email ?? existing.email;
    existing.loginMethod = user.loginMethod ?? existing.loginMethod;
    existing.lastSignedIn = user.lastSignedIn ?? new Date();
    existing.role = user.role ?? existing.role;
    existing.passwordHash = user.passwordHash ?? existing.passwordHash;
    return;
  }

  store.users.push({
    id: counters.users++,
    openId: user.openId,
    name: user.name ?? null,
    email: user.email ?? null,
    loginMethod: user.loginMethod ?? null,
    lastSignedIn: user.lastSignedIn ?? new Date(),
    role: user.role ?? "user",
    passwordHash: user.passwordHash ?? null,
  });
}

export async function getUserByOpenId(openId: string) {
  return store.users.find((user) => user.openId === openId);
}

export async function getUserByEmail(email: string) {
  return store.users.find((user) => user.email === email);
}

export async function updateUserLastSignedInById(id: number) {
  const user = store.users.find((item) => item.id === id);
  if (user) user.lastSignedIn = new Date();
}

export async function updateUserCredentialsById(id: number, passwordHash: string) {
  const user = store.users.find((item) => item.id === id);
  if (user) {
    user.passwordHash = passwordHash;
    user.loginMethod = "admin_password";
  }
}

export async function createEnterpriseLead(lead: InsertEnterpriseLead) {
  store.enterpriseLeads.push({
    id: counters.enterpriseLeads++,
    companyName: lead.companyName,
    contactName: lead.contactName,
    email: lead.email,
    phone: lead.phone,
    companySize: lead.companySize,
    useCase: lead.useCase,
    budget: lead.budget,
    emailVerified: 0,
    createdAt: new Date(),
  });
}

export async function getEnterpriseLeads() {
  return [...store.enterpriseLeads].sort(
    (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
  );
}

export async function trackEvent(event: InsertAnalytics) {
  store.analytics.push({
    id: counters.analytics++,
    ...event,
    createdAt: new Date(),
  });
}

export async function getAnalyticsSummary() {
  const pageViews = store.analytics.filter((item) => item.eventType === "page_view");
  const ctaClicks = store.analytics.filter((item) => item.eventType === "cta_click");
  const totalFormSubmissions = store.enterpriseLeads.length + store.creators.length;
  const uniqueUsers = new Set(store.analytics.map((event) => event.sessionId)).size;

  return {
    totalPageViews: pageViews.length,
    totalCtaClicks: ctaClicks.length,
    totalFormSubmissions,
    totalUniqueUsers: uniqueUsers,
    pageViewsBySource: pageViews.reduce((acc, event) => {
      acc[event.source] = (acc[event.source] || 0) + 1;
      return acc;
    }, {} as Record<string, number>),
    ctaClicksBySource: ctaClicks.reduce((acc, event) => {
      acc[event.source] = (acc[event.source] || 0) + 1;
      return acc;
    }, {} as Record<string, number>),
  };
}

export async function createEmailVerificationToken(token: InsertEmailVerificationToken) {
  store.emailTokens.push({
    id: counters.emailTokens++,
    ...token,
    verified: token.verified ?? 0,
    createdAt: new Date(),
  });
}

export async function getVerificationToken(token: string) {
  return store.emailTokens.find((item) => item.token === token);
}

export async function verifyEmailToken(token: string) {
  const tokenRecord = store.emailTokens.find((item) => item.token === token);
  if (!tokenRecord) throw new Error("Token not found");
  if (tokenRecord.expiresAt < new Date()) throw new Error("Token expired");
  if (tokenRecord.verified) throw new Error("Token already used");

  tokenRecord.verified = 1;
  tokenRecord.verifiedAt = new Date();
  const lead = store.enterpriseLeads.find((item) => item.id === tokenRecord.leadId);
  if (lead) lead.emailVerified = 1;

  return tokenRecord.leadId;
}

export async function getEnterpriseLeadsWithVerification() {
  return getEnterpriseLeads();
}

export async function createCustomLlmCreator(creator: InsertCustomLlmCreator) {
  store.creators.push({
    id: counters.creators++,
    ...creator,
    createdAt: new Date(),
  });
}

export async function getCustomLlmCreators() {
  return [...store.creators].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export async function getGeographicData() {
  return store.analytics.reduce((acc, event) => {
    if (event.country && event.country !== "Unknown") {
      acc[event.country] = (acc[event.country] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);
}

export async function getDeviceStats() {
  const byType = {} as Record<string, number>;
  const byBrowser = {} as Record<string, number>;
  const byOs = {} as Record<string, number>;

  for (const event of store.analytics) {
    if (event.deviceType) {
      byType[event.deviceType] = (byType[event.deviceType] || 0) + 1;
    }
    if (event.browser && event.browser !== "Unknown") {
      byBrowser[event.browser] = (byBrowser[event.browser] || 0) + 1;
    }
    if (event.os && event.os !== "Unknown") {
      byOs[event.os] = (byOs[event.os] || 0) + 1;
    }
  }

  return { byType, byBrowser, byOs };
}

export async function getTrafficSources() {
  return store.analytics.reduce((acc, event) => {
    if (event.referrerSource) {
      acc[event.referrerSource] = (acc[event.referrerSource] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);
}

export async function getUserJourneys() {
  const journeys = {} as Record<
    string,
    Array<{ eventType: string; source: string; timestamp: Date }>
  >;

  for (const event of store.analytics) {
    if (!event.sessionId) continue;
    journeys[event.sessionId] ||= [];
    journeys[event.sessionId].push({
      eventType: event.eventType,
      source: event.source,
      timestamp: event.createdAt,
    });
  }

  for (const sessionId of Object.keys(journeys)) {
    journeys[sessionId].sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
  }

  return journeys;
}

export async function getConversionFunnel() {
  const pageViews = new Set(
    store.analytics.filter((event) => event.eventType === "page_view").map((event) => event.sessionId)
  ).size;
  const ctaClicks = new Set(
    store.analytics.filter((event) => event.eventType === "cta_click").map((event) => event.sessionId)
  ).size;
  const formSubmissions = new Set(
    store.analytics
      .filter((event) => event.eventType === "form_submission")
      .map((event) => event.sessionId)
  ).size;

  return {
    pageViews,
    ctaClicks,
    formSubmissions,
    conversionRates: {
      pageViewToCta: pageViews > 0 ? ((ctaClicks / pageViews) * 100).toFixed(2) : "0",
      ctaToFormSubmission: ctaClicks > 0 ? ((formSubmissions / ctaClicks) * 100).toFixed(2) : "0",
      pageViewToFormSubmission:
        pageViews > 0 ? ((formSubmissions / pageViews) * 100).toFixed(2) : "0",
    },
  };
}

export async function getRecentActivity(limit = 50) {
  return [...store.analytics]
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, limit);
}
