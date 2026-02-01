'use client'

import { useState, useRef, useEffect } from 'react'
import dynamic from 'next/dynamic'

// Dynamically import Mermaid to avoid SSR issues
const Mermaid = dynamic(() => import('./Mermaid'), { ssr: false })

interface PreProps {
  children?: React.ReactNode
  className?: string
  [key: string]: unknown
}

const Pre = ({ children, className = '', ...props }: PreProps) => {
  const preRef = useRef<HTMLPreElement>(null)
  const [copied, setCopied] = useState(false)
  const [mermaidCode, setMermaidCode] = useState<string | null>(null)

  const isMermaid = className.includes('language-mermaid')

  // Extract text content from DOM after mount for Mermaid
  useEffect(() => {
    if (isMermaid && preRef.current) {
      const text = preRef.current.textContent || ''
      console.log('Pre useEffect: extracted text =', text.substring(0, 100))
      if (text.trim()) {
        setMermaidCode(text.trim())
      }
    }
  }, [isMermaid])

  const handleCopy = async () => {
    const codeToCopy = preRef.current?.textContent || ''
    if (codeToCopy) {
      await navigator.clipboard.writeText(codeToCopy)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  // Once we have the mermaid code, render the Mermaid component
  if (isMermaid && mermaidCode) {
    return <Mermaid chart={mermaidCode} />
  }

  return (
    <div className="group relative">
      <pre
        ref={preRef}
        className={className}
        {...props}
        style={isMermaid ? { position: 'absolute', left: '-9999px' } : undefined}
      >
        {children}
      </pre>
      {!isMermaid && (
        <button
          onClick={handleCopy}
          className="absolute top-3 right-3 rounded-md bg-[#3e4451] px-2 py-1 text-xs text-[#abb2bf] opacity-0 transition-opacity group-hover:opacity-100 hover:bg-[#4b5263]"
          aria-label="Copy code"
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      )}
    </div>
  )
}

export default Pre
