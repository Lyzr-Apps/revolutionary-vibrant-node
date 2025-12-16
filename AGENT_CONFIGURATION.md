# Lyzr Agent Configuration

## Agent IDs Reference

### 1. Credit Calculator Manager (Orchestrator)
- **ID**: `6940f878f82f2b2d3f77d3f1`
- **Role**: Workflow Coordinator
- **Model**: GPT-4.1
- **Temperature**: 0.3
- **Top P**: 1
- **Purpose**: Orchestrates architecture analysis and cost estimation
- **Manages**: Architecture Analyst Agent + Cost Estimator Agent
- **Used By**: `/app/api/calculate/route.ts`

### 2. Architecture Analyst Agent (Sub-Agent)
- **ID**: `6940f86ff82f2b2d3f77d3f0`
- **Role**: AI Architecture Specialist
- **Model**: GPT-4.1
- **Temperature**: 0.4
- **Top P**: 1
- **Purpose**: Analyzes problem statements and recommends architecture
- **Outputs**:
  - Number of agents needed
  - Number of knowledge bases
  - Number of tools/integrations
  - Estimated token consumption
  - Monthly session estimates
- **Managed By**: Credit Calculator Manager

### 3. Cost Estimator Agent (Sub-Agent)
- **ID**: `6940f86f4f5531c6f3c6a798`
- **Role**: Pricing & Cost Analyst
- **Model**: GPT-4.1
- **Temperature**: 0.2
- **Top P**: 1
- **Purpose**: Calculates costs based on architecture
- **Outputs**:
  - Item-by-item cost breakdown
  - Token costs per model
  - Retrieval costs
  - Monthly and annual totals
- **Managed By**: Credit Calculator Manager

## Workflow Structure

```
User Input (Form)
    ↓
POST /api/calculate (route.ts)
    ↓
Credit Calculator Manager Agent
    ├→ Architecture Analyst Agent
    │   └→ Returns: agents, KBs, tools, tokens
    │
    └→ Cost Estimator Agent
        └→ Returns: cost breakdown, totals

    Both results aggregated
    ↓
Response to Frontend
    ↓
Results Panel Display
```

## API Key Configuration

**Location**: `.env.local`

```
LYZR_API_KEY=sk-default-obhGvAo6gG9YT9tu6ChjyXLqnw7TxSGY
```

**Note**: This is a server-side only variable and never exposed to browser

## Input Parameters to Manager Agent

The Credit Calculator Manager receives:

```
Problem Statement: {user input}
Usage Tier: {low|medium|high}
  - Low: 1,000 calls/month
  - Medium: 10,000 calls/month
  - High: 100,000 calls/month
Model Selection: {gpt-5|gpt-5-mini|gpt-5-nano}
Estimated Sessions per Month: {number}
```

## Agent Instructions Summary

### Architecture Analyst Instructions
1. Analyze problem statement for required components
2. Determine number of specialized agents (1-5 typical)
3. Identify knowledge bases needed (0 if not RAG)
4. Count tools/integrations required
5. Estimate monthly sessions from usage tier
6. Calculate token consumption:
   - Average input tokens per request
   - Average output tokens per response
   - Monthly total (input + output)
7. Return JSON with:
   - `architecture`: agents, knowledge_bases, tools, sessions_per_month
   - `component_breakdown`: list of components with counts
   - `token_estimation`: avg tokens and monthly totals
   - `reasoning`: explanation of choices

### Cost Estimator Instructions
1. Receive architecture data
2. Apply Lyzr pricing:
   - Agents: $0.10 each/month
   - KBs: $1.00 each/month
   - Tools: $0.10 each/month
   - Sessions: $0.01 each
   - Retrievals: $0.05 per 1,000
3. Calculate token costs by model:
   - GPT-5: $0.003 input, $0.006 output per 1K
   - GPT-5 Mini: $0.0015 input, $0.003 output per 1K
   - GPT-5 Nano: $0.0005 input, $0.001 output per 1K
4. Aggregate all costs
5. Project monthly to annual (×12)
6. Return JSON with:
   - `cost_breakdown`: array of items with quantities and prices
   - `token_costs`: input, output, total, model, cost
   - `retrieval_costs`: monthly retrievals, cost per, total
   - `monthly_total`: final monthly cost
   - `annual_total`: final annual cost
   - `cost_summary`: explanation of major drivers

### Manager Aggregation
Combines both outputs into comprehensive report:
- Architecture summary
- Complete cost breakdown (all items)
- Token information
- Retrieval information
- Total costs (monthly + annual)
- Architectural reasoning
- Cost drivers (list of major factors)

## Temperature Explanation

- **Manager (0.3)**: Lower temperature for consistent orchestration
- **Architecture (0.4)**: Balanced for thoughtful analysis
- **Cost Estimator (0.2)**: Very low for precise calculations

Lower temperatures = more deterministic, higher = more creative

## Pricing Data (Embedded in Agents)

The agents have Lyzr pricing embedded in their instructions:

### Component Base Costs
| Component | Price | Period |
|-----------|-------|--------|
| Agent | $0.10 | /month |
| Knowledge Base | $1.00 | /month |
| Tool | $0.10 | /month |
| Session | $0.01 | /session |
| KB Retrieval | $0.05 | /1K calls |

### Model Token Costs
| Model | Input | Output |
|-------|-------|--------|
| GPT-5 | $0.003/1K | $0.006/1K |
| GPT-5 Mini | $0.0015/1K | $0.003/1K |
| GPT-5 Nano | $0.0005/1K | $0.001/1K |

## Expected Response Format

The API returns:

```json
{
  "success": true,
  "response": {
    "architecture_summary": {
      "agents": 2,
      "knowledge_bases": 1,
      "tools": 1,
      "monthly_sessions": 500
    },
    "cost_breakdown": [
      {
        "item": "Agents",
        "quantity": 2,
        "unit_price": 0.10,
        "subtotal": 0.20
      },
      ...
    ],
    "token_information": {
      "model": "GPT-5 Mini",
      "monthly_input_tokens": 1000000,
      "monthly_output_tokens": 500000,
      "token_cost": 2.50
    },
    "retrieval_information": {
      "monthly_retrievals": 5000,
      "retrieval_cost": 0.25
    },
    "monthly_total": 3.95,
    "annual_total": 47.40,
    "architectural_reasoning": "...",
    "cost_drivers": ["Token costs", "Knowledge base storage"]
  },
  "raw_response": "...",
  "timestamp": "2024-12-16T12:00:00Z"
}
```

## Updating Agents

To modify agent behavior:

1. **Update Agent via Lyzr Dashboard**:
   - Go to agents management
   - Select agent by ID
   - Edit instructions or configuration
   - Save changes (takes effect immediately)

2. **Temperature Tuning**:
   - Lower for more consistent results
   - Higher for more varied responses
   - Don't exceed 1.0

3. **Model Changes**:
   - Can update to latest GPT-4 or other models
   - Affects both response quality and cost

## Testing Agents

### Direct API Test (requires LYZR_API_KEY)

```bash
curl -X POST https://agent-prod.studio.lyzr.ai/v3/inference/chat/ \
  -H "Content-Type: application/json" \
  -H "x-api-key: YOUR_LYZR_API_KEY" \
  -d '{
    "user_id": "test-user",
    "agent_id": "6940f878f82f2b2d3f77d3f1",
    "session_id": "test-session",
    "message": "Calculate costs for a customer support chatbot with 500 FAQ docs using medium usage and GPT-5 Mini"
  }'
```

### Via Application

1. Start dev server: `npm run dev`
2. Fill out form with test inputs
3. Click Calculate Estimate
4. Monitor network tab in browser DevTools
5. Check response in Results Panel

## Monitoring

**Logs Location**: Check Next.js console output for:
- Agent API calls
- Response parsing
- Errors and exceptions

**Debug Mode**: Add console.logs in:
- `/app/api/calculate/route.ts` for backend
- `/app/page.tsx` for frontend

## Performance Notes

- **Cold Start**: First request may take 5-10 seconds (agent initialization)
- **Subsequent Requests**: Usually 2-3 seconds
- **Timeout**: Recommended 30 seconds for production

## Integration Points

### Frontend → Backend
- File: `/app/page.tsx`
- Method: `POST /api/calculate`
- Passes: problemStatement, usageTier, modelSelection, sessions

### Backend → Lyzr
- File: `/app/api/calculate/route.ts`
- Endpoint: `https://agent-prod.studio.lyzr.ai/v3/inference/chat/`
- Auth: `x-api-key` header with LYZR_API_KEY

### Lyzr → Agents
- Manager routes to:
  - Architecture Analyst Agent
  - Cost Estimator Agent
- Results aggregated by Manager

## Troubleshooting Agents

| Issue | Cause | Solution |
|-------|-------|----------|
| "Unauthorized" | Invalid API key | Check .env.local |
| "Agent not found" | Wrong agent ID | Verify ID in route.ts |
| Slow response | Agent processing | Increase timeout |
| Invalid JSON | Agent format | Check agent instructions |
| Missing fields | Agent instructions | Update temperature |

---

**Last Updated**: December 16, 2024
**API Version**: v3
**Status**: Production Ready
