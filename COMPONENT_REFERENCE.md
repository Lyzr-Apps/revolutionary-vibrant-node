# Lyzr Credit Calculator - Component Reference & Dependencies

## Component Dependency Tree

```
HomePage (app/page.tsx)
├── Header
│   └── react-icons/fi (FiSliders)
├── InputPanel
│   ├── useRef hook
│   ├── useEffect hook
│   └── react-icons/fi (FiCalculate, FiRefreshCw, FiDownload)
└── ResultsPanel
    ├── react-icons/fi (FiSmile, FiAlertCircle)
    ├── ArchitectureSummary
    │   └── react-icons/fi (FiBox, FiDatabase, FiTool)
    ├── CostBreakdownTable
    │   └── formatting utilities (formatCurrency)
    ├── TokenUsageCard
    │   ├── react-icons/fi (FiZap, FiInfo)
    │   └── formatting utilities (formatTokens, formatCurrency)
    └── TotalCostCard
        ├── react-icons/fi (FiTrendingUp)
        └── formatting utilities (formatCurrency)
```

## Component Imports

### Main Page
```typescript
// app/page.tsx
'use client'

import { useState } from 'react'
import { Header } from '@/components/Header'
import { InputPanel } from '@/components/InputPanel'
import { ResultsPanel } from '@/components/ResultsPanel'
```

### Header
```typescript
// src/components/Header.tsx
'use client'

import { FiSliders } from 'react-icons/fi'
```

### InputPanel
```typescript
// src/components/InputPanel.tsx
'use client'

import { useRef, useEffect } from 'react'
import { FiCalculate, FiRefreshCw, FiDownload } from 'react-icons/fi'
```

### ResultsPanel
```typescript
// src/components/ResultsPanel.tsx
'use client'

import { FiSmile, FiAlertCircle } from 'react-icons/fi'
import { ArchitectureSummary } from './ArchitectureSummary'
import { CostBreakdownTable } from './CostBreakdownTable'
import { TokenUsageCard } from './TokenUsageCard'
import { TotalCostCard } from './TotalCostCard'
```

### ArchitectureSummary
```typescript
// src/components/ArchitectureSummary.tsx
'use client'

import { FiBox, FiDatabase, FiTool } from 'react-icons/fi'
```

### CostBreakdownTable
```typescript
// src/components/CostBreakdownTable.tsx
'use client'

import { formatCurrency } from '@/utils/formatting'
```

### TokenUsageCard
```typescript
// src/components/TokenUsageCard.tsx
'use client'

import { FiZap, FiInfo } from 'react-icons/fi'
import { formatTokens, formatCurrency } from '@/utils/formatting'
```

### TotalCostCard
```typescript
// src/components/TotalCostCard.tsx
'use client'

import { FiTrendingUp } from 'react-icons/fi'
import { formatCurrency } from '@/utils/formatting'
```

## React Icons Used

| Icon | Component | Import |
|------|-----------|--------|
| FiSliders | Header | from 'react-icons/fi' |
| FiCalculate | InputPanel | from 'react-icons/fi' |
| FiRefreshCw | InputPanel | from 'react-icons/fi' |
| FiDownload | InputPanel | from 'react-icons/fi' |
| FiSmile | ResultsPanel | from 'react-icons/fi' |
| FiAlertCircle | ResultsPanel | from 'react-icons/fi' |
| FiBox | ArchitectureSummary | from 'react-icons/fi' |
| FiDatabase | ArchitectureSummary | from 'react-icons/fi' |
| FiTool | ArchitectureSummary | from 'react-icons/fi' |
| FiZap | TokenUsageCard | from 'react-icons/fi' |
| FiInfo | TokenUsageCard | from 'react-icons/fi' |
| FiTrendingUp | TotalCostCard | from 'react-icons/fi' |

## Utility Functions

### formatting.ts
```typescript
export function formatCurrency(amount: number): string
export function formatNumber(num: number): string
export function formatTokens(tokens: number): string
export function getTierLabel(tier: string): { label: string; callsPerMonth: number }
export function getModelLabel(model: string): string
```

## Types

### calculator.ts
```typescript
export interface CalculationInput {
  problemStatement: string
  usageTier: 'low' | 'medium' | 'high'
  modelSelection: 'gpt-5' | 'gpt-5-mini' | 'gpt-5-nano'
  sessions: number
}

export interface ArchitectureBreakdown {
  agents: number
  knowledgeBases: number
  tools: number
}

export interface CostComponent {
  name: string
  quantity: number | string
  unitPrice: number | string
  subtotal: number
}

export interface CostBreakdown {
  monthlyTotal: number
  annualTotal: number
  components?: CostComponent[]
}

export interface TokenUsage {
  input: number
  output: number
  inputPrice: number
  outputPrice: number
}

export interface CalculationResult {
  architecture?: ArchitectureBreakdown
  costs?: CostBreakdown
  tokens?: TokenUsage
}

export interface ApiCalculateResponse {
  success: boolean
  response?: CalculationResult | string
  raw_response?: string
  error?: string
  timestamp?: string
}
```

## Component Props

### Header
No props required

```typescript
export function Header() { }
```

### InputPanel
```typescript
interface InputPanelProps {
  problemStatement: string
  usageTier: string
  modelSelection: string
  sessions: number
  onProblemStatementChange: (value: string) => void
  onUsageTierChange: (value: string) => void
  onModelSelectionChange: (value: string) => void
  onSessionsChange: (value: number) => void
  onCalculate: () => void
  onRecalculate: () => void
  onExportPdf: () => void
  isLoading: boolean
  hasResults: boolean
}

export function InputPanel(props: InputPanelProps) { }
```

### ResultsPanel
```typescript
interface ResultsPanelProps {
  isLoading: boolean
  error: string | null
  results: CalculationResult | null
  isInitial: boolean
}

export function ResultsPanel(props: ResultsPanelProps) { }
```

### ArchitectureSummary
```typescript
interface ArchitectureSummaryProps {
  agents: number
  knowledgeBases: number
  tools: number
}

export function ArchitectureSummary(props: ArchitectureSummaryProps) { }
```

### CostBreakdownTable
```typescript
interface CostComponent {
  name: string
  quantity: number | string
  unitPrice: number | string
  subtotal: number
}

interface CostBreakdownTableProps {
  items: CostComponent[]
}

export function CostBreakdownTable(props: CostBreakdownTableProps) { }
```

### TokenUsageCard
```typescript
interface TokenUsageCardProps {
  inputTokens: number
  outputTokens: number
  inputPrice: number
  outputPrice: number
}

export function TokenUsageCard(props: TokenUsageCardProps) { }
```

### TotalCostCard
```typescript
interface TotalCostCardProps {
  monthlyCost: number
  annualCost: number
}

export function TotalCostCard(props: TotalCostCardProps) { }
```

## API Route

### POST /api/calculate

**File:** `app/api/calculate/route.ts`

**Request Body:**
```typescript
{
  problemStatement: string
  usageTier: 'low' | 'medium' | 'high'
  modelSelection: 'gpt-5' | 'gpt-5-mini' | 'gpt-5-nano'
  sessions: number
}
```

**Response:**
```typescript
{
  success: boolean
  response: CalculationResult | string
  raw_response: string
  timestamp: string
  error?: string
}
```

**Agent ID:** `6940f878f82f2b2d3f77d3f1`
**API URL:** `https://agent-prod.studio.lyzr.ai/v3/inference/chat/`

## State Management

### HomePage State Variables
```typescript
// Form inputs
const [problemStatement, setProblemStatement] = useState<string>('')
const [usageTier, setUsageTier] = useState<string>('medium')
const [modelSelection, setModelSelection] = useState<string>('gpt-5-mini')
const [sessions, setSessions] = useState<number>(100)

// Results
const [results, setResults] = useState<CalculationResult | null>(null)
const [isLoading, setIsLoading] = useState<boolean>(false)
const [error, setError] = useState<string | null>(null)
const [isInitial, setIsInitial] = useState<boolean>(true)
```

## Event Handlers

### HomePage Event Handlers
```typescript
const handleCalculate = async (): void
const handleRecalculate = (): void
const handleExportPdf = (): void
```

### InputPanel Event Handlers
```typescript
onProblemStatementChange(value: string): void
onUsageTierChange(value: string): void
onModelSelectionChange(value: string): void
onSessionsChange(value: number): void
onCalculate(): void
onRecalculate(): void
onExportPdf(): void
```

## Styling Classes Used

### Tailwind Classes

#### Layout
- `h-screen` - Full viewport height
- `flex` - Flex container
- `w-2/5`, `w-3/5` - Width proportions
- `overflow-hidden`, `overflow-y-auto` - Overflow handling
- `border-r`, `border-b` - Borders

#### Colors
- `bg-white` - White background
- `bg-gray-50`, `bg-gray-100` - Light grays
- `bg-purple-700`, `bg-purple-800` - Primary buttons
- `bg-purple-50` - Accent backgrounds
- `text-gray-900`, `text-gray-700`, `text-gray-600` - Text colors
- `text-purple-700` - Primary text color

#### Typography
- `text-2xl`, `text-lg`, `text-sm` - Font sizes
- `font-bold`, `font-semibold`, `font-medium` - Font weights
- `uppercase` - Text transform

#### Spacing
- `px-4`, `py-2`, `p-6` - Padding
- `mb-4`, `mt-1`, `gap-2` - Margins and gaps
- `space-y-6` - Vertical spacing

#### Components
- `rounded-lg` - Border radius
- `shadow-sm` - Box shadow
- `hover:bg-purple-800` - Hover states
- `disabled:opacity-50` - Disabled states
- `animate-spin` - Animations

#### Grid & Flexbox
- `grid grid-cols-3` - Grid columns
- `items-center`, `justify-center` - Alignment
- `gap-4` - Gap between items

## Dependencies

### Core
- Next.js 15
- React 18
- TypeScript 5

### Styling
- Tailwind CSS
- PostCSS (for Tailwind)

### Icons
- react-icons (FeatherIcons)

### No External Libraries Required For:
- Form handling (native HTML + React hooks)
- API calls (fetch API)
- Date/number formatting (Intl API)
- State management (React hooks)
- PDF export (Blob + URL APIs)

## File Locations

| Component | Path |
|-----------|------|
| Main Page | `/app/project/app/page.tsx` |
| Header | `/app/project/src/components/Header.tsx` |
| InputPanel | `/app/project/src/components/InputPanel.tsx` |
| ResultsPanel | `/app/project/src/components/ResultsPanel.tsx` |
| ArchitectureSummary | `/app/project/src/components/ArchitectureSummary.tsx` |
| CostBreakdownTable | `/app/project/src/components/CostBreakdownTable.tsx` |
| TokenUsageCard | `/app/project/src/components/TokenUsageCard.tsx` |
| TotalCostCard | `/app/project/src/components/TotalCostCard.tsx` |
| Calculate API | `/app/project/app/api/calculate/route.ts` |
| Types | `/app/project/src/types/calculator.ts` |
| Utils | `/app/project/src/utils/formatting.ts` |

## Import Paths Used

All components use absolute paths with `@/` alias:
- `@/components/Header`
- `@/components/InputPanel`
- `@/utils/formatting`
- `@/types/calculator`

This requires proper tsconfig.json configuration (which is already set up).

## Size Summary

| Component | Lines | Complexity |
|-----------|-------|-----------|
| Header | 26 | Low |
| InputPanel | 169 | Medium |
| ArchitectureSummary | 53 | Low |
| CostBreakdownTable | 68 | Low |
| TokenUsageCard | 63 | Low |
| TotalCostCard | 52 | Low |
| ResultsPanel | 84 | Low |
| Main Page | 276 | Medium |
| API Route | 124 | Medium |
| Types | 47 | Low |
| Utils | 43 | Low |
| **Total** | **905** | **Low-Medium** |

## Integration Checklist

- [x] All components import from correct paths
- [x] All types defined and imported
- [x] All utilities imported where needed
- [x] All react-icons imported correctly
- [x] API route configured properly
- [x] No missing dependencies
- [x] 'use client' directives present
- [x] Props interfaces defined
- [x] Event handlers properly typed
- [x] State variables properly initialized
- [x] No circular imports
- [x] TypeScript strict mode compatible
