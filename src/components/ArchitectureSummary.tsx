'use client'

import { FiBox, FiDatabase, FiTool } from 'react-icons/fi'

interface ArchitectureSummaryProps {
  agents: number
  knowledgeBases: number
  tools: number
}

export function ArchitectureSummary({
  agents,
  knowledgeBases,
  tools,
}: ArchitectureSummaryProps) {
  const components = [
    {
      icon: FiBox,
      label: 'Agents',
      value: agents,
      color: 'bg-purple-50',
      iconColor: 'text-purple-700',
    },
    {
      icon: FiDatabase,
      label: 'Knowledge Bases',
      value: knowledgeBases,
      color: 'bg-blue-50',
      iconColor: 'text-blue-700',
    },
    {
      icon: FiTool,
      label: 'Tools',
      value: tools,
      color: 'bg-green-50',
      iconColor: 'text-green-700',
    },
  ]

  return (
    <div className="rounded-lg border border-gray-200 overflow-hidden shadow-sm">
      <div className="bg-gradient-to-r from-purple-50 to-purple-100 px-6 py-4">
        <h3 className="text-sm font-semibold text-gray-900">Architecture Summary</h3>
      </div>
      <div className="grid grid-cols-3 gap-4 p-6">
        {components.map((component) => {
          const Icon = component.icon
          return (
            <div
              key={component.label}
              className={`${component.color} rounded-lg p-4 text-center`}
            >
              <Icon className={`w-6 h-6 ${component.iconColor} mx-auto mb-2`} />
              <div className="text-2xl font-bold text-gray-900">{component.value}</div>
              <div className="text-xs text-gray-600 mt-1">{component.label}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
