'use client'

import React, { useEffect, useState } from 'react'
import { renderMermaid } from 'beautiful-mermaid'

const Mermaid = ({ chart }: { chart: string }) => {
  const [svg, setSvg] = useState('')
  const [error, setError] = useState(false)

  useEffect(() => {
    const renderChart = async () => {
      try {
        const svgContent = await renderMermaid(chart)
        setSvg(svgContent)
        setError(false)
      } catch (e) {
        console.error('Failed to render mermaid chart:', e)
        setError(true)
      }
    }

    if (chart) {
      renderChart()
    }
  }, [chart])

  if (error) {
    return <div className="text-red-500">Failed to render diagram</div>
  }

  return (
    <div className="my-8 flex justify-center overflow-x-auto rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800">
      <div dangerouslySetInnerHTML={{ __html: svg }} className="text-center" />
    </div>
  )
}

export default Mermaid
