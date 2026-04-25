import * as React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowDown, ArrowUp, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

interface MetricProps {
  label: string
  value: string
  trend?: string
  trendDir?: 'up' | 'down' | 'neutral'
  compact?: boolean
}

export function Metric({ label, value, trend, trendDir, compact }: MetricProps) {
  return (
    <Card className="border-border/50 bg-card/50 hover:border-border transition-colors">
      <CardHeader
        className={cn('px-3 pt-3 pb-1 sm:px-4 sm:pt-4 sm:pb-2', compact && 'sm:px-3 sm:pt-3')}
      >
        <CardTitle className="text-muted-foreground text-xs leading-snug font-medium sm:text-sm">
          {label}
        </CardTitle>
      </CardHeader>
      <CardContent className={cn('px-3 pb-3 sm:px-4 sm:pb-4', compact && 'sm:px-3 sm:pb-3')}>
        <div
          className={cn('text-xl font-bold tracking-tight sm:text-2xl', compact && 'sm:text-xl')}
        >
          {value}
        </div>
        {trend && (
          <p
            className={cn(
              'mt-1 flex items-center text-[10px] sm:text-xs',
              trendDir === 'up' && 'text-green-600 dark:text-green-500',
              trendDir === 'down' && 'text-red-600 dark:text-red-500',
              trendDir === 'neutral' && 'text-muted-foreground'
            )}
          >
            {trendDir === 'up' && <ArrowUp className="mr-1 h-3 w-3" />}
            {trendDir === 'down' && <ArrowDown className="mr-1 h-3 w-3" />}
            {trendDir === 'neutral' && <Minus className="mr-1 h-3 w-3" />}
            {trend}
          </p>
        )}
      </CardContent>
    </Card>
  )
}

// Container component for multiple metrics
export function MetricGrid({
  children,
  columns = 3,
  compact = false,
}: {
  children: React.ReactNode
  columns?: 2 | 3 | 4
  compact?: boolean
}) {
  const childrenWithProps = compact
    ? React.Children.map(children, (child) =>
        React.isValidElement<MetricProps>(child)
          ? React.cloneElement(child, { compact: child.props.compact ?? true })
          : child
      )
    : children

  return (
    <div
      className={cn(
        'my-4 grid grid-cols-2 gap-2 sm:my-6 sm:gap-3',
        columns === 2 && 'md:grid-cols-2',
        columns === 3 && 'md:grid-cols-3',
        columns === 4 && 'sm:grid-cols-4',
        compact && 'sm:gap-2'
      )}
    >
      {childrenWithProps}
    </div>
  )
}
