/**
 * Lyzr Credit Calculator Types
 */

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
