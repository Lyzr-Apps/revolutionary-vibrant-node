import { NextRequest, NextResponse } from 'next/server'

/**
 * POST /api/calculate
 * Calculate credit usage for Lyzr platform
 * Calls the Credit Calculator Manager agent
 */

const LYZR_API_URL = 'https://agent-prod.studio.lyzr.ai/v3/inference/chat/'
const CREDIT_CALCULATOR_AGENT_ID = '6940f878f82f2b2d3f77d3f1'

// API key from environment variable only
const LYZR_API_KEY = process.env.LYZR_API_KEY

export async function POST(request: NextRequest) {
  try {
    // Check API key is configured
    if (!LYZR_API_KEY) {
      return NextResponse.json(
        {
          success: false,
          error: 'LYZR_API_KEY not configured in .env.local',
        },
        { status: 500 }
      )
    }

    const body = await request.json()
    const { problemStatement, usageTier, modelSelection, sessions } = body

    // Validate required fields
    if (!problemStatement || !usageTier || !modelSelection || !sessions) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields',
        },
        { status: 400 }
      )
    }

    // Format the message for the Credit Calculator agent
    const message = `Please analyze and calculate the credit requirements for the following:

Problem Statement: ${problemStatement}
Usage Tier: ${usageTier} (calls per month)
Model Selection: ${modelSelection}
Estimated Sessions per Month: ${sessions}

Please provide a detailed breakdown of:
1. Recommended architecture (number of Agents, Knowledge Bases, Tools)
2. Component breakdown with quantities and pricing
3. Token usage estimates (input/output)
4. Total monthly and annual costs`

    // Build request payload for the agent
    const payload = {
      user_id: `user-${Date.now()}`,
      agent_id: CREDIT_CALCULATOR_AGENT_ID,
      session_id: `session-${Date.now()}`,
      message,
    }

    // Call Lyzr API with server-side API key
    const response = await fetch(LYZR_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': LYZR_API_KEY,
      },
      body: JSON.stringify(payload),
    })

    if (response.ok) {
      const data = await response.json()

      // Parse the response - could be string or object
      let parsedResponse = data.response

      if (typeof data.response === 'string') {
        try {
          // Clean up common LLM response issues
          let cleaned = data.response
            .replace(/\\n/g, '\n')
            .replace(/\\r/g, '\r')
            .replace(/\\t/g, '\t')
            .replace(/^```(?:json|JSON)?\s*\n?/gm, '')
            .replace(/\n?```\s*$/gm, '')
            .trim()

          // Try to parse as JSON
          const directParse = JSON.parse(cleaned)
          if (directParse && typeof directParse === 'object') {
            parsedResponse = directParse
          }
        } catch (e) {
          // Keep original response if parsing fails
          console.error('Error parsing agent response:', e)
        }
      }

      return NextResponse.json({
        success: true,
        response: parsedResponse,
        raw_response: data.response,
        timestamp: new Date().toISOString(),
      })
    } else {
      const errorText = await response.text()
      return NextResponse.json(
        {
          success: false,
          error: `API returned status ${response.status}`,
          details: errorText,
        },
        { status: response.status }
      )
    }
  } catch (error) {
    console.error('Calculate API error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    )
  }
}
