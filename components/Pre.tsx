'use client'

import {
  useState,
  useRef,
  useEffect,
  Children,
  isValidElement,
  ReactNode,
  ReactElement,
} from 'react'
import dynamic from 'next/dynamic'

// Dynamically import Mermaid to avoid SSR issues
const Mermaid = dynamic(() => import('./Mermaid'), { ssr: false })

interface PreProps {
  children?: ReactNode
  className?: string
  [key: string]: unknown
}

// Recursively extract text content from React children
function extractTextContent(children: ReactNode): string {
  let text = ''

  Children.forEach(children, (child) => {
    if (typeof child === 'string') {
      text += child
    } else if (typeof child === 'number') {
      text += String(child)
    } else if (isValidElement(child)) {
      const element = child as ReactElement<{ children?: ReactNode }>
      if (element.props && element.props.children) {
        text += extractTextContent(element.props.children)
      }
    }
  })

  return text
}

// Check if children contain mermaid language class
function isMermaidBlock(children: ReactNode, preClassName?: string): boolean {
  // First check if pre itself has the mermaid class
  if (preClassName?.includes('language-mermaid')) {
    return true
  }

  // Check children for mermaid class (typically on code element)
  let found = false
  Children.forEach(children, (child) => {
    if (isValidElement(child)) {
      const element = child as ReactElement<{ className?: string }>
      const childClassName = element.props?.className || ''
      if (childClassName.includes('language-mermaid')) {
        found = true
      }
    }
  })
  return found
}

// Clean up mermaid code - fix common issues
function cleanMermaidCode(code: string): string {
  let cleaned = code.trim()

  // Remove any HTML entities that might have been introduced
  cleaned = cleaned
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")

  // Convert self-closing br tags to standard br (mermaid requires <br> not <br/>)
  cleaned = cleaned.replace(/<br\s*\/>/gi, '<br>')

  // Normalize line endings
  cleaned = cleaned.replace(/\r\n/g, '\n').replace(/\r/g, '\n')

  // Remove any zero-width characters
  cleaned = cleaned.replace(/[\u200B-\u200D\uFEFF]/g, '')

  return cleaned
}

const Pre = ({ children, className = '', ...props }: PreProps) => {
  const preRef = useRef<HTMLPreElement>(null)
  const [copied, setCopied] = useState(false)
  const [mermaidCode, setMermaidCode] = useState<string | null>(null)

  const isMermaid = isMermaidBlock(children, className)

  // Extract mermaid code from React children
  useEffect(() => {
    if (isMermaid && !mermaidCode) {
      const extractedText = extractTextContent(children)
      const cleaned = cleanMermaidCode(extractedText)

      // Debug logging - remove in production
      if (process.env.NODE_ENV === 'development') {
        console.log('Mermaid extracted code:', cleaned.substring(0, 200))
      }

      if (cleaned) {
        setMermaidCode(cleaned)
      }
    }
  }, [isMermaid, children, mermaidCode])

  const handleCopy = async () => {
    const codeToCopy = preRef.current?.textContent || extractTextContent(children)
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

  // For mermaid blocks without extracted code yet, show loading state
  if (isMermaid) {
    return (
      <div className="my-8 flex items-center justify-center py-8">
        <div className="text-muted-foreground text-sm">Loading diagram...</div>
      </div>
    )
  }

  return (
    <div className="group relative">
      <pre ref={preRef} className={className} {...props}>
        {children}
      </pre>
      <button
        onClick={handleCopy}
        className="absolute top-3 right-3 rounded-md bg-[#3e4451] px-2 py-1 text-xs text-[#abb2bf] opacity-0 transition-opacity group-hover:opacity-100 hover:bg-[#4b5263]"
        aria-label="Copy code"
      >
        {copied ? 'Copied!' : 'Copy'}
      </button>
    </div>
  )
}

export default Pre
