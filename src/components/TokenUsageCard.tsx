'use client'

import { FiZap, FiInfo } from 'react-icons/fi'
import { formatTokens, formatCurrency } from '@/utils/formatting'

interface TokenUsageCardProps {
  inputTokens: number
  outputTokens: number
  inputPrice: number
  outputPrice: number
}

export function TokenUsageCard({
  inputTokens,
  outputTokens,
  inputPrice,
  outputPrice,
}: TokenUsageCardProps) {
  const totalTokens = inputTokens + outputTokens
  const totalTokenCost = inputPrice + outputPrice

  return (
    <div className="rounded-lg border border-gray-200 bg-white shadow-sm overflow-hidden">
      <div className="bg-gradient-to-r from-purple-50 to-purple-100 px-6 py-4 flex items-center gap-2">
        <FiZap className="w-5 h-5 text-purple-700" />
        <h3 className="text-sm font-semibold text-gray-900">Token Usage</h3>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div>
            <div className="text-xs font-medium text-gray-600 uppercase tracking-wide mb-1">
              Input Tokens
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {formatTokens(inputTokens)}
            </div>
            <div className="text-sm text-gray-600 mt-2">
              {formatCurrency(inputPrice)} per month
            </div>
          </div>
          <div>
            <div className="text-xs font-medium text-gray-600 uppercase tracking-wide mb-1">
              Output Tokens
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {formatTokens(outputTokens)}
            </div>
            <div className="text-sm text-gray-600 mt-2">
              {formatCurrency(outputPrice)} per month
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-4">
          <div className="flex items-start gap-2">
            <FiInfo className="w-4 h-4 text-gray-600 mt-0.5 flex-shrink-0" />
            <div>
              <div className="text-sm font-medium text-gray-900">
                Total: {formatTokens(totalTokens)} tokens
              </div>
              <div className="text-sm text-gray-600 mt-1">
                Cost: {formatCurrency(totalTokenCost)} per month
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
