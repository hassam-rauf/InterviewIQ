# InterviewIQ — Cost Analysis

## Phase 1: Zero-LLM Backend

No LLM costs. All AI intelligence runs through ChatGPT App (user's own ChatGPT subscription).

| Component | Provider | Monthly Cost (10K users) | Notes |
|---|---|---|---|
| Compute | Fly.io / Railway | ~$10 | Single FastAPI instance, auto-sleep |
| Database | Neon (PostgreSQL) | $0–$25 | Free tier: 0.5 GB, paid: $25/mo for 10 GB |
| Content Storage | Cloudflare R2 | ~$5 | 7 domains × 3 JSON files, minimal bandwidth |
| Domain + SSL | Cloudflare | ~$1 | Free SSL via Cloudflare |
| **Total** | | **$16–$41/mo** | |
| **Per User** | | **$0.002–$0.004** | |

### Why This Is Cheap

- Backend does zero LLM inference — the expensive part is offloaded to ChatGPT
- Content is pre-stored JSON — no generation costs
- SQLite works for dev; Neon free tier covers early production
- Stateless API can scale horizontally

---

## Phase 2: Hybrid Premium (LLM Features)

Only 2 endpoints call the LLM. Only Pro tier users ($19.99/mo) trigger these calls.

### Per-Request LLM Costs

| Feature | Model | Input Tokens | Output Tokens | Cost/Request |
|---|---|---|---|---|
| Evaluate Answer | Claude Sonnet | ~800 | ~500 | ~$0.014 |
| Learning Path | Claude Sonnet | ~1200 | ~600 | ~$0.018 |

**Pricing basis:** Claude Sonnet — $3/M input tokens, $15/M output tokens.

### Usage Projections

| Scenario | Pro Users | Requests/User/Mo | Monthly LLM Cost |
|---|---|---|---|
| Early (100 users) | 10 | 20 | ~$3.20 |
| Growth (1K users) | 100 | 20 | ~$32 |
| Scale (10K users) | 500 | 30 | ~$240 |

### Revenue vs Cost (10K users)

| Item | Monthly |
|---|---|
| Pro subscribers (500 × $19.99) | +$9,995 |
| Premium subscribers (1000 × $9.99) | +$9,990 |
| Infrastructure | -$41 |
| LLM costs | -$240 |
| **Net margin** | **$19,704 (99%+)** |

---

## Phase 3: Web App

| Component | Provider | Monthly Cost |
|---|---|---|
| Hosting | Vercel (free tier) | $0 |
| CDN | Vercel Edge | $0 |
| Build minutes | Vercel (100 hrs free) | $0 |

Next.js app is statically optimizable — most pages are client-rendered, minimal server cost.

---

## Total Cost Summary

| Phase | Monthly Cost | Notes |
|---|---|---|
| Phase 1 (Backend + Content) | $16–$41 | Zero LLM |
| Phase 2 (Premium LLM) | $3–$240 | Scales with Pro users |
| Phase 3 (Web App) | $0 | Vercel free tier |
| **Total** | **$19–$281** | At 10K users |
| **Break-even** | **2 Pro subscribers** | $19.99 × 2 = $39.98 > $19 |

---

## Key Insight

InterviewIQ's architecture keeps costs near-zero for free and premium users. LLM costs only apply to Pro tier users who are paying $19.99/month — each Pro user generates ~$0.48/month in LLM costs at 30 requests/month, yielding a **97.6% margin per Pro user**.
