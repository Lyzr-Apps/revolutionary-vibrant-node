'use client'

import { FiTrendingUp } from 'react-icons/fi'
import { formatCurrency } from '@/utils/formatting'

interface TotalCostCardProps {
  monthlyCost: number
  annualCost: number
}

export function TotalCostCard({ monthlyCost, annualCost }: TotalCostCardProps) {
  return (
    <div className="rounded-lg border border-purple-200 bg-gradient-to-br from-purple-50 to-purple-100 shadow-sm overflow-hidden">
      <div className="bg-purple-700 px-6 py-4 flex items-center gap-2">
        <FiTrendingUp className="w-5 h-5 text-white" />
        <h3 className="text-sm font-semibold text-white">Total Estimated Cost</h3>
      </div>
      <div className="p-6">
        <div className="mb-6 pb-6 border-b border-purple-200">
          <div className="text-xs font-medium text-purple-900 uppercase tracking-wide mb-2">
            Monthly Cost
          </div>
          <div className="text-4xl font-bold text-purple-900">
            {formatCurrency(monthlyCost)}
          </div>
        </div>

        <div>
          <div className="text-xs font-medium text-purple-900 uppercase tracking-wide mb-2">
            Annual Projection
          </div>
          <div className="text-2xl font-semibold text-purple-800">
            {formatCurrency(annualCost)}
          </div>
          <div className="text-sm text-purple-700 mt-2">
            {formatCurrency(monthlyCost)} × 12 months
          </div>
        </div>
      </div>
    </div>
  )
}
