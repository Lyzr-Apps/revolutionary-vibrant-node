# Lyzr Credit Calculator - Quick Start Guide

## 5-Minute Setup

### Step 1: Set Environment Variable
```bash
echo "LYZR_API_KEY=your_api_key_here" > .env.local
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
```
http://localhost:3000
```

That's it! The calculator is now running.

---

## Basic Usage

### What to Do
1. **Fill in the form on the left:**
   - Enter a problem statement (e.g., "Customer support chatbot")
   - Select usage tier (Low/Medium/High)
   - Choose model (GPT-5/Mini/Nano)
   - Adjust sessions per month

2. **Click "Calculate Estimate"**

3. **View results on the right:**
   - Architecture summary (agents, KBs, tools)
   - Cost breakdown table
   - Token usage details
   - Total estimated cost

4. **Export or recalculate:**
   - Click "Export PDF" to download
   - Click "Recalculate" to try different values

---

## File Structure

```
/app/project/
├── app/
│   ├── page.tsx              ← Main calculator UI
│   ├── layout.tsx            ← App layout
│   └── api/calculate/route.ts ← Calculation API
├── src/
│   ├── components/           ← React components
│   ├── types/calculator.ts   ← TypeScript types
│   └── utils/formatting.ts   ← Utility functions
└── Documentation files
```

---

## Component Overview

| Component | Purpose |
|-----------|---------|
| **Header** | Title and branding |
| **InputPanel** | Form controls (left side) |
| **ResultsPanel** | Results display (right side) |
| **ArchitectureSummary** | Component counts card |
| **CostBreakdownTable** | Itemized costs table |
| **TokenUsageCard** | Token metrics |
| **TotalCostCard** | Monthly/annual costs |

---

## API Endpoint

**POST** `/api/calculate`

Request:
```json
{
  "problemStatement": "Your use case description",
  "usageTier": "medium",
  "modelSelection": "gpt-5-mini",
  "sessions": 500
}
```

Response:
```json
{
  "success": true,
  "response": {
    "architecture": {
      "agents": 2,
      "knowledgeBases": 1,
      "tools": 1
    },
    "costs": {
      "monthlyTotal": 2500,
      "annualTotal": 30000,
      "components": [...]
    },
    "tokens": {
      "input": 5000000,
      "output": 2500000,
      "inputPrice": 1200,
      "outputPrice": 600
    }
  }
}
```

---

## Environment Variables

**Required:**
```
LYZR_API_KEY=your_lyzr_api_key_here
```

**Optional:**
```
NODE_ENV=production
```

---

## Common Tasks

### Test the Calculator
```bash
npm run dev
# Navigate to http://localhost:3000
# Try the example use case
# See results appear in ~5-10 seconds
```

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel
```bash
npm i -g vercel
vercel
# Follow the prompts
# Add LYZR_API_KEY in environment variables
```

### View Documentation
- `BUILD_SUMMARY.md` - Complete overview
- `SETUP_GUIDE.txt` - Detailed setup instructions
- `EXAMPLE_RESPONSES.txt` - Testing examples
- `ARCHITECTURE.txt` - Design decisions
- `COMPONENT_REFERENCE.md` - API reference

---

## Features

- **Two-column layout**: 40% input, 60% results
- **Real-time validation**: Char counter, form validation
- **Professional UI**: Purple color scheme, modern cards
- **Error handling**: Clear error messages
- **Smart parsing**: Handles multiple response formats
- **Export**: Download results as HTML report
- **Recalculate**: Modify inputs and try again

---

## Example Use Case

**Inputs:**
- Problem: "Customer support chatbot with 500 FAQ documents"
- Tier: Medium (10K calls/month)
- Model: GPT-5 Mini
- Sessions: 500

**Expected Output:**
- Architecture: 2 Agents, 1 Knowledge Base, 1 Tool
- Monthly Cost: $2,500
- Annual Cost: $30,000
- Token Usage: 7.5M tokens

---

## Troubleshooting

### "LYZR_API_KEY not configured"
→ Add the key to `.env.local`

### No results after calculate
→ Check that LYZR_API_KEY is valid in the dashboard

### Styling looks wrong
→ Run `npm install` and restart dev server

### Components not loading
→ Verify all files are in correct paths (see file structure)

---

## Next Steps

1. **Test with your own API key**
2. **Customize styling** (edit Tailwind classes)
3. **Add more features** (charts, history, etc.)
4. **Deploy to Vercel or Netlify**
5. **Monitor with error tracking** (optional)

---

## Technology Stack

- **Framework:** Next.js 15 with TypeScript
- **Styling:** Tailwind CSS
- **Icons:** react-icons
- **State:** React hooks
- **API:** Fetch + Lyzr Agent

---

## Key Files to Know

| File | Purpose | Edit For... |
|------|---------|-----------|
| `app/page.tsx` | Main UI logic | Form behavior, styling |
| `app/api/calculate/route.ts` | API endpoint | Change agent ID or logic |
| `src/components/*.tsx` | UI components | Layout or component changes |
| `src/utils/formatting.ts` | Number/currency formatting | Format customization |
| `app/globals.css` | Global styles | Color scheme changes |

---

## Current Limitations

- PDF export is HTML format (user saves from browser)
- No persistent state between page refreshes
- No authentication required (add if needed)
- Results shown in card format only (no graphs/charts yet)

All can be enhanced if needed.

---

## Need Help?

1. Check `EXAMPLE_RESPONSES.txt` for testing examples
2. Review `SETUP_GUIDE.txt` for detailed instructions
3. See `ARCHITECTURE.txt` for design decisions
4. Check component imports in `COMPONENT_REFERENCE.md`

---

## Deployment Checklist

Before deploying to production:

- [ ] Set LYZR_API_KEY in production environment
- [ ] Run `npm run build` successfully
- [ ] Test at least one calculation
- [ ] Verify error handling works
- [ ] Check responsive design on mobile
- [ ] Enable HTTPS on production domain
- [ ] Monitor error logs (Sentry, LogRocket, etc.)
- [ ] Set up analytics if needed
- [ ] Document for team

---

## Success!

You now have a fully functional credit calculator:
- Beautiful UI with professional fintech design
- Full integration with Lyzr Agent API
- Error handling and loading states
- Export functionality
- Ready to customize and deploy

Start the server and enjoy!

```bash
npm run dev
# → http://localhost:3000
```
