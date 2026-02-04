import React from 'react'

interface StepProps {
  number: number | string
  title: string
  children: React.ReactNode
}

// Convert backtick-wrapped text to <code> elements
function processInlineCode(children: React.ReactNode): React.ReactNode {
  if (typeof children === 'string') {
    const parts = children.split(/(`[^`]+`)/)
    if (parts.length === 1) return children

    return parts.map((part, i) => {
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code
            key={i}
            className="bg-primary/10 text-primary rounded px-1.5 py-0.5 text-sm font-medium"
          >
            {part.slice(1, -1)}
          </code>
        )
      }
      return part
    })
  }

  if (React.isValidElement<{ children?: React.ReactNode }>(children) && children.props?.children) {
    return React.cloneElement(children, {
      ...children.props,
      children: processInlineCode(children.props.children),
    })
  }

  if (Array.isArray(children)) {
    return children.map((child, i) => (
      <React.Fragment key={i}>{processInlineCode(child)}</React.Fragment>
    ))
  }

  return children
}

export function Step({ number, title, children }: StepProps) {
  return (
    <div className="my-6 flex gap-4">
      <div className="flex-none">
        <div className="bg-primary text-primary-foreground flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold">
          {number}
        </div>
      </div>
      <div className="flex-1">
        <h3 className="mt-0.5 mb-2 text-lg font-semibold">{title}</h3>
        <div className="text-muted-foreground">{processInlineCode(children)}</div>
      </div>
    </div>
  )
}
