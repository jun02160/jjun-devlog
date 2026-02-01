'use client'

import React from 'react' // Added React
import Pre from 'pliny/ui/Pre'
import Mermaid from './Mermaid'

const CustomPre = ({ children, ...props }: React.ComponentProps<typeof Pre>) => {
  let isMermaid = false
  let chart = ''

  if (React.isValidElement(children)) {
    const childProps = children.props as { className?: string; children?: React.ReactNode }
    // Robust class detection (handles "language-mermaid", "mermaid", etc.)
    const className = childProps.className || ''
    const isMermaidClass = /language-mermaid|mermaid/.test(className)

    if (isMermaidClass) {
      isMermaid = true
      // Extract text content whether it's a string, array, or object (prism tokens)
      const extractText = (node: React.ReactNode): string => {
        if (typeof node === 'string') return node
        if (typeof node === 'number') return String(node)
        if (Array.isArray(node)) return node.map(extractText).join('')
        if (React.isValidElement(node)) {
          const props = node.props as { children?: React.ReactNode }
          return extractText(props.children)
        }
        return ''
      }
      chart = extractText(childProps.children)
    }
  }

  if (isMermaid && chart) {
    return <Mermaid chart={chart} />
  }

  return <Pre {...props}>{children}</Pre>
}

export default CustomPre
