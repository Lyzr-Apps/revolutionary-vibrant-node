'use client'

import { FiSliders } from 'react-icons/fi'

export function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-purple-700">
            <FiSliders className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Lyzr Credit Calculator</h1>
            <p className="text-sm text-gray-600">
              Calculate your platform credits and estimated costs
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
