'use client'

import { formatCurrency } from '@/utils/formatting'

interface LineItem {
  name: string
  quantity: number | string
  unitPrice: number | string
  subtotal: number
}

interface CostBreakdownTableProps {
  items: LineItem[]
}

export function CostBreakdownTable({ items }: CostBreakdownTableProps) {
  return (
    <div className="rounded-lg border border-gray-200 overflow-hidden shadow-sm">
      <div className="bg-gradient-to-r from-purple-50 to-purple-100 px-6 py-4">
        <h3 className="text-sm font-semibold text-gray-900">Component Breakdown</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                Item
              </th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">
                Quantity
              </th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">
                Unit Price
              </th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">
                Subtotal
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr
                key={index}
                className={`border-b border-gray-200 ${
                  index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                } hover:bg-purple-50 transition-colors`}
              >
                <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                  {item.name}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900 text-right">
                  {typeof item.quantity === 'number'
                    ? item.quantity.toLocaleString()
                    : item.quantity}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900 text-right">
                  {typeof item.unitPrice === 'number'
                    ? formatCurrency(item.unitPrice)
                    : item.unitPrice}
                </td>
                <td className="px-6 py-4 text-sm font-semibold text-gray-900 text-right">
                  {formatCurrency(item.subtotal)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
