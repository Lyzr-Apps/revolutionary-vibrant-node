'use client'

import { useState } from 'react'
import { Header } from '@/components/Header'
import { InputPanel } from '@/components/InputPanel'
import { ResultsPanel } from '@/components/ResultsPanel'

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

export default function HomePage() {
  // Form state
  const [problemStatement, setProblemStatement] = useState('')
  const [usageTier, setUsageTier] = useState('medium')
  const [modelSelection, setModelSelection] = useState('gpt-5-mini')
  const [sessions, setSessions] = useState(100)

  // Results state
  const [results, setResults] = useState<CalculationResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isInitial, setIsInitial] = useState(true)

  // Parse agent response to extract structured data
  const parseAgentResponse = (response: any): CalculationResult => {
    const result: CalculationResult = {
      architecture: {
        agents: 1,
        knowledgeBases: 1,
        tools: 1,
      },
      costs: {
        monthlyTotal: 0,
        annualTotal: 0,
        components: [],
      },
      tokens: {
        input: 0,
        output: 0,
        inputPrice: 0,
        outputPrice: 0,
      },
    }

    // Handle different response types
    if (typeof response === 'object' && response !== null) {
      // Extract architecture info
      if (response.architecture) {
        result.architecture = {
          agents: response.architecture.agents ?? 1,
          knowledgeBases: response.architecture.knowledgeBases ?? response.architecture.knowledge_bases ?? 1,
          tools: response.architecture.tools ?? 1,
        }
      }

      // Extract costs
      if (response.costs) {
        result.costs = {
          monthlyTotal: response.costs.monthlyTotal ?? response.costs.monthly_total ?? 0,
          annualTotal: response.costs.annualTotal ?? response.costs.annual_total ?? 0,
          components: response.costs.components ?? response.costs.breakdown ?? [],
        }
      }

      // Extract token usage
      if (response.tokens) {
        result.tokens = {
          input: response.tokens.input ?? 0,
          output: response.tokens.output ?? 0,
          inputPrice: response.tokens.inputPrice ?? response.tokens.input_price ?? 0,
          outputPrice: response.tokens.outputPrice ?? response.tokens.output_price ?? 0,
        }
      }

      // Try to extract from nested response object
      if (response.response && typeof response.response === 'object') {
        return parseAgentResponse(response.response)
      }
    }

    // If we only got a string, create a reasonable default response
    if (typeof response === 'string') {
      // Parse the string to extract numbers if possible
      const agentsMatch = response.match(/(\d+)\s*(?:agents?|Agents?)/i)
      const kbMatch = response.match(/(\d+)\s*(?:knowledge bases?|KBs?|Knowledge Bases?)/i)
      const toolsMatch = response.match(/(\d+)\s*(?:tools?|Tools?)/i)
      const costMatch = response.match(/\$?([\d,]+\.?\d*)\s*(?:\/month|monthly|per month)/i)

      if (agentsMatch || kbMatch || toolsMatch) {
        result.architecture = {
          agents: agentsMatch ? parseInt(agentsMatch[1]) : 1,
          knowledgeBases: kbMatch ? parseInt(kbMatch[1]) : 1,
          tools: toolsMatch ? parseInt(toolsMatch[1]) : 1,
        }
      }

      if (costMatch) {
        const monthlyCost = parseFloat(costMatch[1].replace(/,/g, ''))
        result.costs = {
          monthlyTotal: monthlyCost,
          annualTotal: monthlyCost * 12,
          components: [
            {
              name: 'Total Monthly Cost',
              quantity: '—',
              unitPrice: '—',
              subtotal: monthlyCost,
            },
          ],
        }
      }
    }

    return result
  }

  const handleCalculate = async () => {
    if (!problemStatement.trim()) {
      setError('Please enter a problem statement')
      return
    }

    setIsLoading(true)
    setError(null)
    setIsInitial(false)

    try {
      const response = await fetch('/api/calculate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          problemStatement,
          usageTier,
          modelSelection,
          sessions,
        }),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        setError(data.error || 'Failed to calculate estimate')
        return
      }

      // Parse the agent response
      const parsedResults = parseAgentResponse(data.response ?? data.raw_response)
      setResults(parsedResults)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  const handleRecalculate = () => {
    setResults(null)
    setError(null)
    setIsInitial(true)
  }

  const handleExportPdf = () => {
    // Create a simple HTML representation for PDF export
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Lyzr Credit Calculator Report</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; color: #333; }
          h1 { color: #6B46C1; }
          .section { margin-bottom: 30px; }
          table { width: 100%; border-collapse: collapse; }
          th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
          th { background-color: #f5f5f5; }
          .highlight { background-color: #f0e6ff; }
        </style>
      </head>
      <body>
        <h1>Lyzr Credit Calculator Report</h1>
        <div class="section">
          <h2>Input Parameters</h2>
          <p><strong>Problem Statement:</strong> ${problemStatement}</p>
          <p><strong>Usage Tier:</strong> ${usageTier}</p>
          <p><strong>Model:</strong> ${modelSelection}</p>
          <p><strong>Sessions/Month:</strong> ${sessions.toLocaleString()}</p>
        </div>

        ${results ? `
        <div class="section">
          <h2>Architecture Summary</h2>
          <p>Agents: ${results.architecture?.agents ?? 0}</p>
          <p>Knowledge Bases: ${results.architecture?.knowledgeBases ?? 0}</p>
          <p>Tools: ${results.architecture?.tools ?? 0}</p>
        </div>

        <div class="section">
          <h2>Cost Summary</h2>
          <p class="highlight"><strong>Monthly Cost: $${(results.costs?.monthlyTotal ?? 0).toFixed(2)}</strong></p>
          <p><strong>Annual Projection: $${(results.costs?.annualTotal ?? 0).toFixed(2)}</strong></p>
        </div>
        ` : ''}
      </body>
      </html>
    `

    const blob = new Blob([htmlContent], { type: 'text/html' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'lyzr-credit-report.html'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className="h-screen flex flex-col bg-white">
      <Header />
      <div className="flex-1 flex overflow-hidden">
        {/* Left panel - 40% */}
        <div className="w-2/5 flex flex-col">
          <InputPanel
            problemStatement={problemStatement}
            usageTier={usageTier}
            modelSelection={modelSelection}
            sessions={sessions}
            onProblemStatementChange={setProblemStatement}
            onUsageTierChange={setUsageTier}
            onModelSelectionChange={setModelSelection}
            onSessionsChange={setSessions}
            onCalculate={handleCalculate}
            onRecalculate={handleRecalculate}
            onExportPdf={handleExportPdf}
            isLoading={isLoading}
            hasResults={results !== null}
          />
        </div>

        {/* Right panel - 60% */}
        <div className="w-3/5 flex flex-col">
          <ResultsPanel
            isLoading={isLoading}
            error={error}
            results={results}
            isInitial={isInitial}
          />
        </div>
      </div>
    </div>
  )
}
