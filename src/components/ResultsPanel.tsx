'use client'

import { FiSmile, FiAlertCircle } from 'react-icons/fi'
import { ArchitectureSummary } from './ArchitectureSummary'
import { CostBreakdownTable } from './CostBreakdownTable'
import { TokenUsageCard } from './TokenUsageCard'
import { TotalCostCard } from './TotalCostCard'

interface CalculationResult {
  architecture?: {
    agents: number
    knowledgeBases: number
    tools: number
  }
  costs?: {
    monthlyTotal: number
    annualTotal: number
    components?: Array<{
      name: string
      quantity: number | string
      unitPrice: number | string
      subtotal: number
    }>
  }
  tokens?: {
    input: number
    output: number
    inputPrice: number
    outputPrice: number
  }
}

interface ResultsPanelProps {
  isLoading: boolean
  error: string | null
  results: CalculationResult | null
  isInitial: boolean
}

export function ResultsPanel({
  isLoading,
  error,
  results,
  isInitial,
}: ResultsPanelProps) {
  return (
    <div className="h-full overflow-y-auto bg-gray-50 p-6">
      <div className="max-w-3xl space-y-6">
        {isInitial && !isLoading && !results && (
          <div className="rounded-lg border border-gray-200 bg-white p-8 text-center">
            <FiSmile className="w-12 h-12 text-purple-700 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Welcome to Credit Calculator
            </h3>
            <p className="text-gray-600 mb-6">
              Enter your requirements and click "Calculate Estimate" to see the detailed
              breakdown of credits and costs.
            </p>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-left">
              <p className="text-sm font-semibold text-purple-900 mb-2">Example Use Case:</p>
              <p className="text-sm text-purple-800 mb-3">
                Customer support chatbot with 500 FAQ documents
              </p>
              <ul className="text-sm text-purple-700 space-y-1">
                <li>• Expected Architecture: 2 Agents, 1 KB, 1 Tool</li>
                <li>• Usage: Medium tier (10K calls/month)</li>
                <li>• Model: GPT-5 Mini</li>
              </ul>
            </div>
          </div>
        )}

        {isLoading && (
          <div className="rounded-lg border border-gray-200 bg-white p-8 text-center">
            <div className="flex justify-center mb-4">
              <div className="w-8 h-8 border-4 border-purple-200 border-t-purple-700 rounded-full animate-spin" />
            </div>
            <p className="text-gray-600 font-medium">Calculating your estimate...</p>
          </div>
        )}

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4">
            <div className="flex gap-3">
              <FiAlertCircle className="w-5 h-5 text-red-700 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-red-900">Calculation Error</h3>
                <p className="text-sm text-red-700 mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {results && !isLoading && (
          <>
            {results.architecture && (
              <ArchitectureSummary
                agents={results.architecture.agents}
                knowledgeBases={results.architecture.knowledgeBases}
                tools={results.architecture.tools}
              />
            )}

            {results.costs?.components && (
              <CostBreakdownTable items={results.costs.components} />
            )}

            {results.tokens && (
              <TokenUsageCard
                inputTokens={results.tokens.input}
                outputTokens={results.tokens.output}
                inputPrice={results.tokens.inputPrice}
                outputPrice={results.tokens.outputPrice}
              />
            )}

            {results.costs && (
              <TotalCostCard
                monthlyCost={results.costs.monthlyTotal}
                annualCost={results.costs.annualTotal}
              />
            )}
          </>
        )}
      </div>
    </div>
  )
}
