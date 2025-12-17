'use client'

import { useState, useCallback } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import {
  FiBox,
  FiDatabase,
  FiTool,
  FiDownload,
  FiCopy,
  FiShare2,
  FiChevronDown,
  FiLoader,
  FiAlert,
  FiCheck,
} from 'react-icons/fi'

// Type definitions
interface CalculationInput {
  problem_statement: string
  monthly_interactions: number
  kb_queries: number
  model_preference: string
}

interface ArchitectureComponent {
  type: string
  count: number
  name: string
}

interface CostItem {
  category: string
  component: string
  unit_price: number
  quantity: number
  subtotal: number
}

interface CostBreakdown {
  items: CostItem[]
  one_time_setup: number
  per_interaction: number
  monthly_at_volume: number
  annual_projection: number
}

interface CalculationResult {
  architecture_summary: string
  components: ArchitectureComponent[]
  cost_breakdown: CostBreakdown
  monthly_interactions: number
  kb_queries: number
  model_preference: string
}

// Example prompts
const EXAMPLE_PROMPTS = [
  'Customer support chatbot with knowledge base and email integration',
  'Sales assistant that searches docs and sends emails',
  'Multi-agent document analyzer with Slack notifications',
]

// Header Component
function Header() {
  return (
    <div className="bg-gradient-to-r from-[#1a1f36] to-[#2d3651] text-white px-8 py-6 shadow-lg">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 bg-[#4f46e5] rounded-lg flex items-center justify-center font-bold text-sm">
            LY
          </div>
          <span className="text-xl font-bold">Lyzr</span>
        </div>
        <h1 className="text-3xl font-bold">Credit Calculator</h1>
        <p className="text-gray-300 text-sm mt-1">Estimate your AI agent infrastructure costs</p>
      </div>
    </div>
  )
}

// Configuration Panel Component
function ConfigurationPanel({
  monthlyInteractions,
  setMonthlyInteractions,
  kbQueries,
  setKbQueries,
  modelPreference,
  setModelPreference,
  isConfigExpanded,
  setIsConfigExpanded,
}: {
  monthlyInteractions: number
  setMonthlyInteractions: (value: number) => void
  kbQueries: number
  setKbQueries: (value: number) => void
  modelPreference: string
  setModelPreference: (value: string) => void
  isConfigExpanded: boolean
  setIsConfigExpanded: (value: boolean) => void
}) {
  return (
    <Card className="border border-gray-200">
      <Collapsible open={isConfigExpanded} onOpenChange={setIsConfigExpanded} className="w-full">
        <CollapsibleTrigger asChild>
          <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Configuration</CardTitle>
                <CardDescription>Adjust volume and model settings</CardDescription>
              </div>
              <FiChevronDown
                className={`transition-transform ${isConfigExpanded ? 'rotate-180' : ''}`}
                size={20}
              />
            </div>
          </CardHeader>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <CardContent className="space-y-6 border-t pt-6">
            {/* Monthly Interactions Slider */}
            <div>
              <Label className="text-sm font-semibold text-gray-700">
                Monthly Interactions: <span className="text-[#4f46e5] font-mono">{monthlyInteractions.toLocaleString()}</span>
              </Label>
              <p className="text-xs text-gray-500 mb-3">Range: 100 - 100,000</p>
              <Slider
                value={[monthlyInteractions]}
                onValueChange={(value) => setMonthlyInteractions(value[0])}
                min={100}
                max={100000}
                step={100}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>100</span>
                <span>100,000</span>
              </div>
            </div>

            <Separator />

            {/* KB Queries Slider */}
            <div>
              <Label className="text-sm font-semibold text-gray-700">
                Knowledge Base Queries: <span className="text-[#4f46e5] font-mono">{kbQueries.toLocaleString()}</span>
              </Label>
              <p className="text-xs text-gray-500 mb-3">Range: 100 - 50,000</p>
              <Slider
                value={[kbQueries]}
                onValueChange={(value) => setKbQueries(value[0])}
                min={100}
                max={50000}
                step={100}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>100</span>
                <span>50,000</span>
              </div>
            </div>

            <Separator />

            {/* Model Preference */}
            <div>
              <Label htmlFor="model-select" className="text-sm font-semibold text-gray-700 mb-2 block">
                Model Preference
              </Label>
              <Select value={modelPreference} onValueChange={setModelPreference}>
                <SelectTrigger id="model-select" className="w-full">
                  <SelectValue placeholder="Select a model" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="GPT-4.1">GPT-4.1</SelectItem>
                  <SelectItem value="GPT-4.1 Mini">GPT-4.1 Mini</SelectItem>
                  <SelectItem value="GPT-4.1 Nano">GPT-4.1 Nano</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  )
}

// Problem Statement Input Component
function ProblemStatementInput({
  problemStatement,
  setProblemStatement,
  onSelectExample,
}: {
  problemStatement: string
  setProblemStatement: (value: string) => void
  onSelectExample: (example: string) => void
}) {
  const charCount = problemStatement.length
  const maxChars = 500

  return (
    <Card className="border border-gray-200">
      <CardHeader>
        <CardTitle className="text-lg">Problem Statement</CardTitle>
        <CardDescription>Describe your use case in detail</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="problem-textarea" className="text-sm font-semibold text-gray-700 mb-2 block">
            Your Use Case
          </Label>
          <Textarea
            id="problem-textarea"
            placeholder="Describe your use case..."
            value={problemStatement}
            onChange={(e) => setProblemStatement(e.target.value.slice(0, maxChars))}
            rows={6}
            className="w-full resize-none border border-gray-300 focus:border-[#4f46e5] focus:ring-1 focus:ring-[#4f46e5]"
          />
          <div className="flex justify-between items-center mt-2">
            <p className="text-xs text-gray-500">
              {charCount} / {maxChars} characters
            </p>
            <div className="w-20 h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#4f46e5] transition-all"
                style={{ width: `${(charCount / maxChars) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div>
          <Label className="text-sm font-semibold text-gray-700 mb-2 block">Example Prompts</Label>
          <div className="space-y-2">
            {EXAMPLE_PROMPTS.map((example, idx) => (
              <button
                key={idx}
                onClick={() => onSelectExample(example)}
                className="w-full text-left px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-[#4f46e5] transition-colors text-sm text-gray-700"
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Architecture Diagram Component
function ArchitectureDiagram({ components }: { components: ArchitectureComponent[] }) {
  const iconMap: { [key: string]: React.ReactNode } = {
    Manager: <FiBox size={24} />,
    Agent: <FiBox size={24} />,
    'Knowledge Base': <FiDatabase size={24} />,
    Tool: <FiTool size={24} />,
  }

  const colorMap: { [key: string]: string } = {
    Manager: 'bg-blue-100 text-blue-700 border-blue-300',
    Agent: 'bg-purple-100 text-purple-700 border-purple-300',
    'Knowledge Base': 'bg-green-100 text-green-700 border-green-300',
    Tool: 'bg-orange-100 text-orange-700 border-orange-300',
  }

  return (
    <Card className="border border-gray-200">
      <CardHeader>
        <CardTitle className="text-lg">Architecture Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {components.map((comp, idx) => (
            <div key={idx} className={`p-4 rounded-lg border ${colorMap[comp.type] || 'bg-gray-100 text-gray-700 border-gray-300'}`}>
              <div className="flex items-center gap-3 mb-2">
                <div>{iconMap[comp.type] || <FiBox size={20} />}</div>
                <div>
                  <p className="font-semibold text-sm">{comp.name}</p>
                  <p className="text-xs opacity-75">{comp.type}</p>
                </div>
              </div>
              <Badge variant="secondary" className="mt-2 font-mono">
                {comp.count}x
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

// Cost Breakdown Table Component
function CostBreakdownTable({ items }: { items: CostItem[] }) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)
  }

  return (
    <Card className="border border-gray-200">
      <CardHeader>
        <CardTitle className="text-lg">Cost Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Component</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Unit Price</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Quantity</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, idx) => (
                <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-4">
                    <p className="font-medium text-gray-900">{item.component}</p>
                    <p className="text-xs text-gray-500">{item.category}</p>
                  </td>
                  <td className="text-right py-3 px-4 font-mono text-gray-900">
                    {formatCurrency(item.unit_price)}
                  </td>
                  <td className="text-right py-3 px-4 font-mono text-gray-900">{item.quantity}</td>
                  <td className="text-right py-3 px-4 font-mono font-semibold text-[#4f46e5]">
                    {formatCurrency(item.subtotal)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}

// Cost Summary Component
function CostSummary({ breakdown }: { breakdown: CostBreakdown }) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)
  }

  return (
    <Card className="border-2 border-[#4f46e5] bg-gradient-to-br from-blue-50 to-white">
      <CardHeader>
        <CardTitle className="text-lg text-[#1a1f36]">Cost Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">One-Time Setup</p>
            <p className="text-2xl font-bold text-[#1a1f36] font-mono">{formatCurrency(breakdown.one_time_setup)}</p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Per Interaction</p>
            <p className="text-2xl font-bold text-[#1a1f36] font-mono">{formatCurrency(breakdown.per_interaction)}</p>
          </div>
        </div>

        <Separator className="my-4" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Monthly (At Configured Volume)</p>
            <p className="text-2xl font-bold text-[#4f46e5] font-mono">{formatCurrency(breakdown.monthly_at_volume)}</p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Annual Projection</p>
            <p className="text-2xl font-bold text-[#1a1f36] font-mono">{formatCurrency(breakdown.annual_projection)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Export Actions Component
function ExportActions({ result }: { result: CalculationResult | null }) {
  const [copied, setCopied] = useState(false)

  const handleCopyToClipboard = () => {
    if (!result) return
    const text = `Lyzr Credit Calculator Estimate

Problem: ${result.architecture_summary}

Configuration:
- Monthly Interactions: ${result.monthly_interactions.toLocaleString()}
- KB Queries: ${result.kb_queries.toLocaleString()}
- Model: ${result.model_preference}

Cost Summary:
- One-Time Setup: $${result.cost_breakdown.one_time_setup.toFixed(2)}
- Per Interaction: $${result.cost_breakdown.per_interaction.toFixed(2)}
- Monthly (at configured volume): $${result.cost_breakdown.monthly_at_volume.toFixed(2)}
- Annual Projection: $${result.cost_breakdown.annual_projection.toFixed(2)}`

    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownloadCSV = () => {
    if (!result) return

    let csv = 'Lyzr Credit Calculator Estimate\n\n'
    csv += 'Architecture Summary\n'
    csv += `${result.architecture_summary}\n\n`

    csv += 'Configuration\n'
    csv += `Monthly Interactions,${result.monthly_interactions}\n`
    csv += `KB Queries,${result.kb_queries}\n`
    csv += `Model Preference,${result.model_preference}\n\n`

    csv += 'Cost Breakdown\n'
    csv += 'Component,Unit Price,Quantity,Subtotal\n'
    result.cost_breakdown.items.forEach((item) => {
      csv += `"${item.component}","$${item.unit_price.toFixed(2)}",${item.quantity},"$${item.subtotal.toFixed(2)}"\n`
    })

    csv += '\nCost Summary\n'
    csv += `One-Time Setup,"$${result.cost_breakdown.one_time_setup.toFixed(2)}"\n`
    csv += `Per Interaction,"$${result.cost_breakdown.per_interaction.toFixed(2)}"\n`
    csv += `Monthly at Configured Volume,"$${result.cost_breakdown.monthly_at_volume.toFixed(2)}"\n`
    csv += `Annual Projection,"$${result.cost_breakdown.annual_projection.toFixed(2)}"\n`

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `lyzr-credit-estimate-${Date.now()}.csv`
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)
  }

  return (
    <Card className="border border-gray-200">
      <CardHeader>
        <CardTitle className="text-lg">Export Results</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-2">
          <Button
            disabled={!result}
            variant="outline"
            className="w-full justify-start gap-2 text-gray-700 hover:text-[#4f46e5]"
            onClick={handleCopyToClipboard}
          >
            {copied ? (
              <>
                <FiCheck size={18} />
                Copied!
              </>
            ) : (
              <>
                <FiCopy size={18} />
                Copy to Clipboard
              </>
            )}
          </Button>
          <Button
            disabled={!result}
            variant="outline"
            className="w-full justify-start gap-2 text-gray-700 hover:text-[#4f46e5]"
            onClick={handleDownloadCSV}
          >
            <FiDownload size={18} />
            Download CSV
          </Button>
          <Button
            disabled={!result}
            variant="outline"
            className="w-full justify-start gap-2 text-gray-700 hover:text-[#4f46e5]"
          >
            <FiShare2 size={18} />
            Share Results
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

// Results Panel Component
function ResultsPanel({
  loading,
  error,
  result,
}: {
  loading: boolean
  error: string | null
  result: CalculationResult | null
}) {
  if (loading) {
    return (
      <Card className="border border-gray-200 h-96 flex items-center justify-center">
        <CardContent className="text-center">
          <FiLoader className="animate-spin mx-auto mb-4 text-[#4f46e5]" size={32} />
          <p className="text-gray-700 font-medium">Analyzing architecture...</p>
          <p className="text-gray-500 text-sm mt-2">This may take a moment</p>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card className="border border-red-200 bg-red-50">
        <CardContent className="pt-6">
          <div className="flex gap-3">
            <FiAlert className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
            <div>
              <p className="font-semibold text-red-900">Error</p>
              <p className="text-red-800 text-sm mt-1">{error}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!result) {
    return (
      <Card className="border border-gray-200">
        <CardContent className="pt-12 text-center">
          <div className="mb-4 text-4xl text-gray-300">
            <FiDatabase size={48} className="mx-auto" />
          </div>
          <p className="text-gray-700 font-medium">No results yet</p>
          <p className="text-gray-500 text-sm mt-2">Fill in your problem statement and click Calculate to get started</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-green-700 bg-green-50 border border-green-200 p-3 rounded-lg">
        <FiCheck size={20} />
        <p className="font-medium">Calculation complete</p>
      </div>

      <ArchitectureDiagram components={result.components} />
      <CostBreakdownTable items={result.cost_breakdown.items} />
      <CostSummary breakdown={result.cost_breakdown} />
      <ExportActions result={result} />
    </div>
  )
}

// Main Page Component
export default function HomePage() {
  // Agent IDs
  const MANAGER_AGENT_ID = '6942d6743cc5fbe223b014dd'

  // Form state
  const [problemStatement, setProblemStatement] = useState('')
  const [monthlyInteractions, setMonthlyInteractions] = useState(5000)
  const [kbQueries, setKbQueries] = useState(2500)
  const [modelPreference, setModelPreference] = useState('GPT-4.1')
  const [isConfigExpanded, setIsConfigExpanded] = useState(false)

  // Results state
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<CalculationResult | null>(null)

  const handleSelectExample = (example: string) => {
    setProblemStatement(example)
  }

  const handleCalculate = useCallback(async () => {
    if (!problemStatement.trim()) {
      setError('Please enter a problem statement')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const input: CalculationInput = {
        problem_statement: problemStatement,
        monthly_interactions: monthlyInteractions,
        kb_queries: kbQueries,
        model_preference: modelPreference,
      }

      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          agent_id: MANAGER_AGENT_ID,
          message: `Calculate credit costs for the following use case: ${JSON.stringify(input)}`,
          user_id: 'credit-calculator-user',
          session_id: `session-${Date.now()}`,
        }),
      })

      const data = await response.json()

      if (!data.success) {
        setError(data.error || 'Failed to calculate estimate')
        setLoading(false)
        return
      }

      // Parse the response - it should be a parsed object from the route
      const agentResponse = data.response

      if (!agentResponse || agentResponse.status === 'error') {
        setError(agentResponse?.message || 'Agent calculation failed')
        setLoading(false)
        return
      }

      // Extract the result from the agent response
      const calculationResult = agentResponse.result as CalculationResult

      if (!calculationResult) {
        setError('Invalid response format from agent')
        setLoading(false)
        return
      }

      // Ensure components array exists
      if (!calculationResult.components) {
        calculationResult.components = []
      }

      // Ensure cost breakdown exists
      if (!calculationResult.cost_breakdown) {
        calculationResult.cost_breakdown = {
          items: [],
          one_time_setup: 0,
          per_interaction: 0,
          monthly_at_volume: 0,
          annual_projection: 0,
        }
      }

      // Store the input parameters in the result
      calculationResult.monthly_interactions = monthlyInteractions
      calculationResult.kb_queries = kbQueries
      calculationResult.model_preference = modelPreference

      setResult(calculationResult)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Network error occurred'
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }, [problemStatement, monthlyInteractions, kbQueries, modelPreference, MANAGER_AGENT_ID])

  const handleReset = () => {
    setProblemStatement('')
    setMonthlyInteractions(5000)
    setKbQueries(2500)
    setModelPreference('GPT-4.1')
    setError(null)
    setResult(null)
    setIsConfigExpanded(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-8 py-8">
        <div className="grid grid-cols-5 gap-8">
          {/* Left Panel - 40% */}
          <div className="col-span-2 space-y-6">
            <ProblemStatementInput
              problemStatement={problemStatement}
              setProblemStatement={setProblemStatement}
              onSelectExample={handleSelectExample}
            />

            <ConfigurationPanel
              monthlyInteractions={monthlyInteractions}
              setMonthlyInteractions={setMonthlyInteractions}
              kbQueries={kbQueries}
              setKbQueries={setKbQueries}
              modelPreference={modelPreference}
              setModelPreference={setModelPreference}
              isConfigExpanded={isConfigExpanded}
              setIsConfigExpanded={setIsConfigExpanded}
            />

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <Button
                onClick={handleCalculate}
                disabled={loading || !problemStatement.trim()}
                className="w-full bg-[#4f46e5] hover:bg-[#4338ca] text-white font-semibold py-6 h-auto"
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <FiLoader className="animate-spin" size={18} />
                    Calculating...
                  </div>
                ) : (
                  'Calculate Estimate'
                )}
              </Button>
              <Button
                onClick={handleReset}
                variant="outline"
                className="w-full py-6 h-auto text-gray-700 border-gray-300 hover:bg-gray-50"
              >
                Reset
              </Button>
            </div>
          </div>

          {/* Right Panel - 60% */}
          <div className="col-span-3">
            <ResultsPanel loading={loading} error={error} result={result} />
          </div>
        </div>
      </main>
    </div>
  )
}
