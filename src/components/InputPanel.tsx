'use client'

import { useRef, useEffect } from 'react'
import { BiCalculator, BiRefresh, BiDownload } from 'react-icons/bi'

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

export function InputPanel({
  problemStatement,
  usageTier,
  modelSelection,
  sessions,
  onProblemStatementChange,
  onUsageTierChange,
  onModelSelectionChange,
  onSessionsChange,
  onCalculate,
  onRecalculate,
  onExportPdf,
  isLoading,
  hasResults,
}: InputPanelProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = Math.min(
        textareaRef.current.scrollHeight,
        500
      ) + 'px'
    }
  }, [problemStatement])

  const charCount = problemStatement.length
  const charLimit = 500

  return (
    <div className="h-full overflow-y-auto bg-white p-6 border-r border-gray-200">
      <div className="space-y-6 max-w-md">
        {/* Problem Statement */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            Problem Statement
          </label>
          <div className="relative">
            <textarea
              ref={textareaRef}
              value={problemStatement}
              onChange={(e) => onProblemStatementChange(e.target.value.slice(0, charLimit))}
              placeholder="Describe your use case (e.g., Customer support chatbot with FAQ documents)"
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-700 focus:border-transparent resize-none"
            />
            <div className="mt-1 text-xs text-gray-500 text-right">
              {charCount}/{charLimit}
            </div>
          </div>
        </div>

        {/* Usage Tier */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            Usage Tier
          </label>
          <div className="space-y-2">
            {[
              { value: 'low', label: 'Low (1K calls/month)' },
              { value: 'medium', label: 'Medium (10K calls/month)' },
              { value: 'high', label: 'High (100K calls/month)' },
            ].map((tier) => (
              <label key={tier.value} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="usage-tier"
                  value={tier.value}
                  checked={usageTier === tier.value}
                  onChange={(e) => onUsageTierChange(e.target.value)}
                  className="w-4 h-4 text-purple-700 cursor-pointer"
                />
                <span className="text-sm text-gray-700">{tier.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Model Selection */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            Model Selection
          </label>
          <div className="space-y-2">
            {[
              { value: 'gpt-5', label: 'GPT-5' },
              { value: 'gpt-5-mini', label: 'GPT-5 Mini' },
              { value: 'gpt-5-nano', label: 'GPT-5 Nano' },
            ].map((model) => (
              <label key={model.value} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="model-selection"
                  value={model.value}
                  checked={modelSelection === model.value}
                  onChange={(e) => onModelSelectionChange(e.target.value)}
                  className="w-4 h-4 text-purple-700 cursor-pointer"
                />
                <span className="text-sm text-gray-700">{model.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Sessions per Month */}
        <div>
          <label htmlFor="sessions" className="block text-sm font-semibold text-gray-900 mb-2">
            Estimated Sessions/month
          </label>
          <input
            id="sessions"
            type="number"
            value={sessions}
            onChange={(e) => onSessionsChange(Math.max(1, parseInt(e.target.value) || 1))}
            min="1"
            step="100"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-700 focus:border-transparent"
          />
        </div>

        {/* Buttons */}
        <div className="pt-4 space-y-3">
          <button
            onClick={onCalculate}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-purple-700 text-white font-semibold rounded-lg hover:bg-purple-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <BiCalculator className="w-4 h-4" />
            {isLoading ? 'Calculating...' : 'Calculate Estimate'}
          </button>

          {hasResults && (
            <>
              <button
                onClick={onRecalculate}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-purple-700 text-purple-700 font-semibold rounded-lg hover:bg-purple-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <BiRefresh className="w-4 h-4" />
                Recalculate
              </button>

              <button
                onClick={onExportPdf}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-purple-700 text-purple-700 font-semibold rounded-lg hover:bg-purple-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <BiDownload className="w-4 h-4" />
                Export PDF
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
