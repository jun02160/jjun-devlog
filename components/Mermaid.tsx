'use client'

import { useEffect, useState, useRef } from 'react'
import mermaid from 'mermaid'
import { useTheme } from 'next-themes'
import { AlertCircle, Code } from 'lucide-react'

// Generate a random ID for the mermaid diagram
const randomId = () => `mermaid-diagram-${Math.round(Math.random() * 10000)}`

interface MermaidProps {
  chart: string
}

const Mermaid = ({ chart }: MermaidProps) => {
  const [svg, setSvg] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const { resolvedTheme } = useTheme()
  const renderAttempted = useRef(false)

  useEffect(() => {
    // Prevent multiple render attempts for the same chart
    if (renderAttempted.current) return

    const renderChart = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const id = randomId()
        const mermaidTheme = resolvedTheme === 'dark' ? 'dark' : 'default'

        // Custom theme with blog's design system colors
        const themeVariables =
          resolvedTheme === 'dark'
            ? {
                primaryColor: '#ff6b6b',
                primaryTextColor: '#ffffff',
                primaryBorderColor: '#ff8a8a',
                secondaryColor: '#4ecdc4',
                secondaryTextColor: '#1a1a2e',
                secondaryBorderColor: '#6ed9d2',
                tertiaryColor: '#2d2d44',
                tertiaryTextColor: '#e0e0e0',
                tertiaryBorderColor: '#3d3d5c',
                lineColor: '#6b7280',
                textColor: '#e0e0e0',
                mainBkg: '#1f1f35',
                nodeBorder: '#4b5563',
                clusterBkg: '#252542',
                titleColor: '#ffffff',
                edgeLabelBackground: '#1f1f35',
              }
            : {
                primaryColor: '#ff6b6b',
                primaryTextColor: '#1a1a2e',
                primaryBorderColor: '#ff8a8a',
                secondaryColor: '#4ecdc4',
                secondaryTextColor: '#1a1a2e',
                secondaryBorderColor: '#3dbdb5',
                tertiaryColor: '#f8f9fa',
                tertiaryTextColor: '#1a1a2e',
                tertiaryBorderColor: '#e9ecef',
                lineColor: '#6b7280',
                textColor: '#1a1a2e',
                mainBkg: '#ffffff',
                nodeBorder: '#d1d5db',
                clusterBkg: '#f3f4f6',
                titleColor: '#1a1a2e',
                edgeLabelBackground: '#ffffff',
              }

        mermaid.initialize({
          theme: 'base',
          themeVariables,
          securityLevel: 'loose',
          startOnLoad: false,
          fontFamily: 'system-ui, Pretendard, sans-serif',
          flowchart: {
            htmlLabels: true,
            useMaxWidth: true,
            curve: 'basis',
            padding: 20,
            nodeSpacing: 50,
            rankSpacing: 60,
          },
          sequence: {
            diagramMarginX: 40,
            diagramMarginY: 25,
            actorMargin: 60,
            width: 150,
            height: 45,
            boxMargin: 10,
            boxTextMargin: 6,
            noteMargin: 12,
            messageMargin: 40,
            mirrorActors: true,
            useMaxWidth: false,
          },
        })

        // Debug: log the chart content in development
        if (process.env.NODE_ENV === 'development') {
          console.log('Mermaid rendering chart:', chart.substring(0, 100))
        }

        renderAttempted.current = true
        const { svg: svgCode } = await mermaid.render(id, chart)
        setSvg(svgCode)
      } catch (e) {
        const errorMessage = e instanceof Error ? e.message : 'Unknown error'
        console.error('Mermaid render error:', errorMessage)
        console.error('Chart content:', chart)
        setError(errorMessage)
      } finally {
        setIsLoading(false)
      }
    }

    if (chart && resolvedTheme) {
      renderChart()
    }
  }, [chart, resolvedTheme])

  // Reset render attempt when chart changes
  useEffect(() => {
    renderAttempted.current = false
  }, [chart])

  if (isLoading) {
    return (
      <div className="bg-muted/30 my-6 flex items-center justify-center rounded-xl py-12 sm:my-8">
        <div className="text-muted-foreground text-sm">Loading diagram...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="border-border bg-muted/20 my-6 space-y-3 rounded-xl border p-4 sm:my-8">
        <div className="flex items-center gap-2">
          <AlertCircle className="text-destructive h-4 w-4" />
          <span className="text-destructive text-sm font-medium">Failed to render diagram</span>
        </div>
        {process.env.NODE_ENV === 'development' && (
          <details className="text-muted-foreground text-xs">
            <summary className="hover:text-foreground cursor-pointer">Show details</summary>
            <pre className="bg-muted mt-2 overflow-auto rounded p-2 text-[10px]">
              Error: {error}
              {'\n\n'}
              Chart:
              {'\n'}
              {chart.substring(0, 500)}
              {chart.length > 500 ? '...' : ''}
            </pre>
          </details>
        )}
        {/* Fallback: show the raw code */}
        <details className="text-muted-foreground text-xs">
          <summary className="hover:text-foreground flex cursor-pointer items-center gap-1">
            <Code className="h-3 w-3" />
            Show raw mermaid code
          </summary>
          <pre className="bg-muted mt-2 overflow-auto rounded p-3 text-xs">{chart}</pre>
        </details>
      </div>
    )
  }

  return (
    <div className="my-6 flex justify-center overflow-x-auto sm:my-8">
      <div
        className="mermaid-diagram [&_svg]:max-w-full"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    </div>
  )
}

export default Mermaid
