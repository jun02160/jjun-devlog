'use client'

import { useEffect, useState } from 'react'
import mermaid from 'mermaid'
import { useTheme } from 'next-themes'

// Generate a random ID for the mermaid diagram
const randomId = () => `mermaid-diagram-${Math.round(Math.random() * 10000)}`

const Mermaid = ({ chart }: { chart: string }) => {
  const [svg, setSvg] = useState('')
  const [error, setError] = useState(false)
  const { resolvedTheme } = useTheme()

  useEffect(() => {
    const renderChart = async () => {
      console.log('Mermaid: Attempting to render chart:', chart?.substring(0, 100))
      try {
        const id = randomId()
        const mermaidTheme = resolvedTheme === 'dark' ? 'dark' : 'default'

        mermaid.initialize({
          theme: mermaidTheme,
          securityLevel: 'loose',
          startOnLoad: false,
        })

        // The render function returns an object with the svg code
        const { svg: svgCode } = await mermaid.render(id, chart)
        console.log('Mermaid: Successfully rendered')
        setSvg(svgCode)
        setError(false)
      } catch (e) {
        console.error('Failed to render mermaid chart:', e)
        console.error('Chart content was:', chart)
        setError(true)
      }
    }

    if (chart && resolvedTheme) {
      renderChart()
    }
  }, [chart, resolvedTheme])

  if (error) {
    return <div className="text-red-500">Failed to render diagram</div>
  }

  return (
    <div className="my-8 flex justify-center overflow-x-auto">
      <div dangerouslySetInnerHTML={{ __html: svg }} />
    </div>
  )
}

export default Mermaid
