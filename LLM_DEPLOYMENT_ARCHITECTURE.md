# LLM Deployment Architecture for Qiko

## Executive Summary

This document provides architectural guidance for deploying your custom LLM alongside the Qiko landing page. The key decision is whether to manage your LLM in a separate creator app or integrate it directly into this landing site. The recommendation depends on your business model, scalability needs, and operational preferences.

---

## Architecture Options

### Option 1: Separate Creator App (Recommended for MVP)

**Architecture Overview:**
- **Creator App**: A dedicated application where you build, train, and manage your LLM using natural language descriptions
- **Landing Site**: This Qiko landing page serves as your public-facing storefront and lead capture system
- **Integration**: The landing site links to the creator app for LLM management; the deployed LLM is accessed via API

**Advantages:**
- **Separation of Concerns**: Landing site focuses on marketing and lead capture; creator app focuses on LLM development
- **Scalability**: Each system scales independently without affecting the other
- **Flexibility**: You can update your LLM without touching the landing site, and vice versa
- **Faster Iteration**: Changes to the LLM don't require redeploying the entire landing infrastructure
- **Cost Efficiency**: Resources are allocated based on actual usage of each system

**Disadvantages:**
- **Operational Complexity**: Managing two separate systems requires coordination
- **User Experience**: Users must navigate between two different interfaces
- **Data Synchronization**: Lead data from the landing site must be synced to the creator app if needed

**When to Choose This:**
- You're in MVP phase and want to validate product-market fit quickly
- Your LLM requires frequent updates and iterations
- You expect high traffic to the landing site but lower usage of the LLM management interface
- You want to reuse the creator app for multiple LLM projects

**Implementation:**
```
┌─────────────────────────────────────────────────────────────┐
│                    Landing Site (qiko.ai)                   │
│  - Public pages (Home, Pricing, About, Enterprise)          │
│  - Lead capture forms                                        │
│  - Analytics dashboard (/dashboard)                         │
│  - CTA: "Create my custom LLM" → Links to Creator App       │
└─────────────────────────────────────────────────────────────┘
                              ↓
                    (OAuth/API Integration)
                              ↓
┌─────────────────────────────────────────────────────────────┐
│              Creator App (separate deployment)              │
│  - LLM builder interface                                    │
│  - Model training & configuration                           │
│  - Deployment orchestration                                 │
│  - API key management                                       │
└─────────────────────────────────────────────────────────────┘
                              ↓
                    (REST/GraphQL API)
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                    Deployed LLM Instances                   │
│  - Customer-specific model deployments                      │
│  - GPU infrastructure                                       │
│  - Model serving endpoints                                  │
└─────────────────────────────────────────────────────────────┘
```

---

### Option 2: Integrated LLM Management (Recommended for Scale)

**Architecture Overview:**
- **Single Application**: Landing site, lead management, and LLM builder all in one system
- **Unified Dashboard**: Admin dashboard includes both analytics and LLM management
- **Direct Integration**: LLM deployment directly triggered from the landing site

**Advantages:**
- **Unified User Experience**: Everything in one place; users don't context-switch
- **Simplified Operations**: Single deployment pipeline, single database, single auth system
- **Better Data Coherence**: Lead data and LLM data are in the same system
- **Faster Development**: No inter-service communication overhead
- **Easier Monitoring**: Single observability stack for the entire application

**Disadvantages:**
- **Complexity**: Single application becomes large and harder to maintain
- **Scaling Challenges**: All components must scale together, even if one is underutilized
- **Deployment Risk**: Changes to landing site require full redeployment, including LLM infrastructure
- **Resource Contention**: High landing site traffic could impact LLM management responsiveness

**When to Choose This:**
- You're scaling beyond MVP and have product-market fit
- You expect similar traffic patterns for landing site and LLM management
- You have a dedicated DevOps team to manage complexity
- You want to optimize operational costs by sharing infrastructure

**Implementation:**
```
┌──────────────────────────────────────────────────────────────┐
│                    Unified Qiko Platform                     │
│  ┌────────────────────────────────────────────────────────┐  │
│  │ Public Facing                                          │  │
│  │ - Landing pages                                        │  │
│  │ - Lead capture                                         │  │
│  │ - Public API endpoints                                 │  │
│  └────────────────────────────────────────────────────────┘  │
│  ┌────────────────────────────────────────────────────────┐  │
│  │ Admin/Creator Dashboard                                │  │
│  │ - Analytics & metrics                                  │  │
│  │ - LLM builder interface                                │  │
│  │ - Lead management                                      │  │
│  │ - Model deployment controls                            │  │
│  └────────────────────────────────────────────────────────┘  │
│  ┌────────────────────────────────────────────────────────┐  │
│  │ Backend Services                                       │  │
│  │ - Lead management & verification                       │  │
│  │ - LLM orchestration                                    │  │
│  │ - Analytics tracking                                   │  │
│  │ - Model serving                                        │  │
│  └────────────────────────────────────────────────────────┘  │
│  ┌────────────────────────────────────────────────────────┐  │
│  │ Database & Infrastructure                              │  │
│  │ - PostgreSQL (leads, analytics, LLM metadata)          │  │
│  │ - GPU cluster (model inference)                        │  │
│  │ - Object storage (model weights, training data)        │  │
│  └────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
```

---

## Recommendation: Hybrid Approach for Your Use Case

Given that you're building a landing page for an AI platform where creators build custom LLMs, we recommend **Option 1 (Separate Creator App)** for the following reasons:

1. **Clear Product Separation**: Your landing site is a marketing tool; the creator app is a development tool. These serve different purposes and audiences.

2. **Scalability**: Enterprise customers may have high LLM usage but low landing site traffic, and vice versa. Separate systems allow independent scaling.

3. **Operational Flexibility**: You can upgrade or maintain the creator app without affecting your marketing presence.

4. **Faster Time to Market**: You can launch the landing site immediately while developing the creator app in parallel.

5. **Future Growth**: As you add more features (analytics, monitoring, billing), the separation makes it easier to add specialized services.

---

## Integration Points Between Systems

### 1. Lead Capture → Creator App

When an enterprise lead submits the form on your landing site, the data should flow to the creator app:

```typescript
// Landing site: Enterprise form submission
await trpc.enterprise.submitLead.mutate({
  companyName: "Acme Corp",
  contactName: "John Doe",
  email: "john@acme.com",
  // ... other fields
});

// Backend: After saving to landing site DB, sync to creator app
await syncLeadToCreatorApp({
  leadId: lead.id,
  companyName: lead.companyName,
  contactName: lead.contactName,
  email: lead.email,
});
```

### 2. Email Verification Flow

The landing site handles email verification:

```
1. Lead submits form on landing site
2. Landing site sends verification email with token
3. Lead clicks verification link → /verify-email?token=xxx
4. Landing site verifies token and marks lead as verified
5. Creator app can then invite the verified lead to build their LLM
```

### 3. LLM Deployment Callback

When a creator deploys an LLM in the creator app, notify the landing site:

```typescript
// Creator app: After successful LLM deployment
await notifyLandingSite({
  leadId: lead.id,
  llmId: model.id,
  deploymentUrl: model.apiEndpoint,
  status: "deployed",
});

// Landing site: Update lead record with deployment info
await updateLeadWithLLMInfo({
  leadId,
  llmId,
  deploymentUrl,
});
```

### 4. Shared Authentication (Optional)

If you want seamless authentication between systems:

```typescript
// Use OAuth/JWT tokens that both systems recognize
// Landing site OAuth → Creator app OAuth
// Both systems validate tokens from the same issuer
```

---

## Database Schema Considerations

### Landing Site Database (Current)

```sql
-- Leads captured from landing site
enterprise_leads {
  id, companyName, contactName, email, phone,
  companySize, useCase, budget, emailVerified,
  createdAt, updatedAt
}

-- Analytics data
analytics {
  id, eventType, source, sessionId, metadata, createdAt
}

-- Email verification tokens
email_verification_tokens {
  id, leadId, token, email, verified, expiresAt, verifiedAt
}
```

### Creator App Database (Separate)

```sql
-- Creator/LLM projects
llm_projects {
  id, createdBy, projectName, description, status,
  modelType, trainingDataUrl, deploymentStatus, createdAt
}

-- LLM instances (deployed models)
llm_instances {
  id, projectId, modelVersion, deploymentUrl, gpuAllocation,
  status, createdAt, updatedAt
}

-- Synced leads from landing site
synced_leads {
  id, landingSiteLeadId, projectId, status, createdAt
}
```

---

## Implementation Roadmap

### Phase 1: Landing Site (Current - Complete)
- ✅ Public pages (Home, Pricing, About, Enterprise)
- ✅ Lead capture forms
- ✅ Email verification flow
- ✅ Admin dashboard with analytics
- ✅ Database schema for leads and analytics

### Phase 2: Creator App (Separate Deployment)
- [ ] LLM builder interface (natural language form)
- [ ] Model configuration & training
- [ ] GPU orchestration
- [ ] Deployment management
- [ ] API key generation
- [ ] Lead sync from landing site

### Phase 3: Integration Layer
- [ ] API endpoints for lead sync
- [ ] Webhook notifications for deployments
- [ ] Shared authentication (optional)
- [ ] Dashboard showing LLM status on landing site

### Phase 4: Monetization & Scale
- [ ] Billing integration (Stripe)
- [ ] Usage analytics per LLM
- [ ] Multi-tenant support
- [ ] Advanced monitoring & alerting

---

## Deployment Strategy

### Landing Site (This Project)

**Current Setup:**
- Hosted on Manus platform
- Domain: qiko.ai
- Database: PostgreSQL (Manus managed)
- Deploy: Push to main branch → Automatic deployment

**Scaling Considerations:**
- CDN for static assets (images, CSS)
- Redis caching for analytics queries
- Database connection pooling

### Creator App (Future)

**Recommended Hosting:**
- **Option A**: Manus platform (same as landing site) - Simplest
- **Option B**: Railway/Render - More control, easier GPU management
- **Option C**: AWS/GCP - Most control, highest complexity

**Infrastructure:**
- Node.js/Python backend for LLM orchestration
- GPU cluster for model training/inference
- Object storage (S3) for model weights
- Message queue (Redis/RabbitMQ) for async jobs

---

## Security Considerations

### Data Isolation

```
Landing Site Database
├── Public lead data (company name, use case)
└── Email verification tokens

Creator App Database
├── Private LLM configurations
├── Training data (may contain sensitive info)
├── API keys & credentials
└── Deployment credentials
```

### API Security

- Landing site → Creator app: Use API keys or OAuth tokens
- Creator app → Landing site: Use webhooks with HMAC signatures
- All inter-service communication: HTTPS only
- Rate limiting on both sides

### Lead Data Privacy

- Landing site stores minimal PII (name, email, company)
- Email verification ensures lead ownership
- Creator app only receives verified leads
- GDPR compliance: Implement data deletion workflows

---

## Cost Analysis

| Component | Separate Apps | Integrated |
|-----------|---------------|-----------|
| Landing Site Hosting | $20-50/mo | $50-200/mo |
| Creator App Hosting | $50-150/mo | - |
| Database (shared) | $20-50/mo | $20-50/mo |
| GPU Cluster | $500-2000/mo | $500-2000/mo |
| CDN & Storage | $10-30/mo | $10-30/mo |
| **Total** | **$600-2280/mo** | **$580-2280/mo** |

**Recommendation**: Separate apps are slightly more expensive but offer better scalability and operational flexibility.

---

## Next Steps

1. **Finalize Landing Site**: Continue with current implementation (complete)
2. **Design Creator App**: Create wireframes and database schema for LLM builder
3. **Plan Integration**: Define API contracts between systems
4. **MVP Creator App**: Build minimal LLM builder (text input → model config)
5. **Test End-to-End**: Verify lead flow from landing site → creator app
6. **Launch Creator App**: Deploy alongside landing site
7. **Monitor & Iterate**: Collect feedback and optimize

---

## Questions to Consider

- **Who are your primary users?** (Enterprise teams vs. individual creators)
- **How frequently will LLMs be updated?** (Daily vs. monthly)
- **What's your expected traffic ratio?** (Landing site vs. creator app)
- **Do you need real-time LLM status on the landing site?**
- **Will you support multiple LLMs per creator?**
- **What's your go-to-market timeline?**

Answering these questions will help refine the architecture further.
