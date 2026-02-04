import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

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

interface RcaRootProps {
  children: React.ReactNode
}

export function RcaRoot({ children }: RcaRootProps) {
  return <div className="my-4 space-y-3 sm:my-6 sm:space-y-4">{children}</div>
}

interface RcaItemProps {
  title: string
  result: 'success' | 'failure' | 'in-progress' | 'prevention'
  children: React.ReactNode
}

const resultConfig = {
  success: {
    badgeClassName: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-0',
    headerClassName: 'bg-green-50/50 dark:bg-green-950/20',
  },
  failure: {
    badgeClassName: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-0',
    headerClassName: 'bg-red-50/50 dark:bg-red-950/20',
  },
  'in-progress': {
    badgeClassName:
      'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 border-0',
    headerClassName: 'bg-yellow-50/50 dark:bg-yellow-950/20',
  },
  prevention: {
    badgeClassName: 'bg-muted text-muted-foreground',
    headerClassName: 'bg-muted/30',
  },
}

export function RcaItem({ title, result, children }: RcaItemProps) {
  const config = resultConfig[result] || resultConfig.prevention

  return (
    <Card className="border-border/50 overflow-hidden">
      <CardHeader
        className={cn(
          'flex flex-row items-center justify-between gap-2 px-4 py-3 sm:px-5 sm:py-3',
          config.headerClassName
        )}
      >
        <CardTitle className="text-xs font-semibold sm:text-sm">{title}</CardTitle>
        <Badge
          className={cn('shrink-0 text-[9px] uppercase sm:text-[10px]', config.badgeClassName)}
        >
          {result}
        </Badge>
      </CardHeader>
      <CardContent className="px-4 py-3 text-xs sm:px-5 sm:py-4 sm:text-sm">
        {processInlineCode(children)}
      </CardContent>
    </Card>
  )
}
