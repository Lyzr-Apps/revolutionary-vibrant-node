# Lyzr Credit Calculator - Quick Start Guide

## 30-Second Setup

```bash
# 1. Ensure API key is in .env.local (already configured)
cat .env.local | grep LYZR_API_KEY

# 2. Install dependencies (if not done)
npm install

# 3. Start development server
npm run dev

# 4. Open browser
# http://localhost:3333
```

## Application Overview

A cost estimation tool for Lyzr AI platform applications. Users describe their AI app idea, and the system recommends the architecture and calculates expected costs.

## Main Components

### Input Panel (Left Side, 40%)
- **Problem Statement**: Describe your AI application (max 500 chars)
- **Usage Tier**: Low (1K), Medium (10K), or High (100K) calls/month
- **Model Selection**: GPT-5, GPT-5 Mini, or GPT-5 Nano
- **Sessions/Month**: Expected monthly sessions (min 1)
- **Calculate Button**: Triggers the estimation

### Results Panel (Right Side, 60%)
- **Architecture Summary**: Number of agents, knowledge bases, tools
- **Cost Breakdown**: Itemized costs for each component
- **Token Usage**: Input/output tokens and pricing
- **Total Costs**: Monthly and annual projections

## Example Usage

1. **Input**: "Customer support chatbot with FAQ knowledge base for 500 documents"
2. **Select**: Medium usage tier, GPT-5 Mini model
3. **Sessions**: 500/month
4. **Result**:
   - Architecture: 2 Agents, 1 KB, 1 Tool
   - Base: $1.20
   - Retrievals: $0.25 (5000 @ $0.05/1K)
   - Tokens: $2.50 (estimated)
   - **Total: $3.95/month, $47.40/year**

## Features

- Real-time form validation
- Textarea auto-resize with character counter
- Loading indicator during calculation
- Error messages (no popups/toasts)
- Export estimate as file
- Recalculation with different parameters

## Pricing Reference

**Per Component:**
- Agent: $0.10/month
- Knowledge Base: $1.00/month
- Tool: $0.10/month
- Session: $0.01 (tracked)

**Per 1,000 Retrievals:** $0.05

**Token Pricing:**
- GPT-5: $0.003 input, $0.006 output per 1K
- GPT-5 Mini: $0.0015 input, $0.003 output per 1K
- GPT-5 Nano: $0.0005 input, $0.001 output per 1K

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 3333 in use | `pkill -f "next dev"` then retry |
| Blank page | Check browser console for errors |
| API errors | Verify LYZR_API_KEY in .env.local |
| Slow response | Wait 5-10 seconds for agent processing |

## Common Use Cases

### Small Project
- Problem: "Internal chatbot using 10 FAQ documents"
- Usage: Low (1K calls)
- Model: GPT-5 Nano
- Cost: ~$5-10/month

### Medium Project
- Problem: "Customer support bot with 500 docs, ticket creation"
- Usage: Medium (10K calls)
- Model: GPT-5 Mini
- Cost: ~$50-100/month

### Large Project
- Problem: "Multi-agent system for enterprise with RAG across 10K docs"
- Usage: High (100K+ calls)
- Model: GPT-5
- Cost: $500+/month

## Next Steps

1. Explore different problem descriptions
2. Compare usage scenarios
3. Adjust model selections for cost optimization
4. Export estimates for stakeholders
5. Use costs for budget planning

## Support

- **Issue?** Check `.env.local` has LYZR_API_KEY
- **Want to modify?** See `/src/components/` for React components
- **Need API details?** Check `/app/api/calculate/route.ts`

## File Locations

```
/app/project/
├── app/page.tsx              ← Main calculator
├── app/api/calculate/route.ts ← Backend
├── src/components/           ← UI components
└── .env.local                ← API key (already configured)
```

---

**Ready to estimate costs!** Open http://localhost:3333
