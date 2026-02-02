import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowDown, ArrowUp, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

interface MetricProps {
  label: string
  value: string
  trend?: string
  trendDir?: 'up' | 'down' | 'neutral'
}

export function Metric({ label, value, trend, trendDir }: MetricProps) {
  return (
    <Card className="border-border/50 bg-card/50 hover:border-border transition-colors">
      <CardHeader className="px-3 pt-3 pb-1 sm:px-4 sm:pt-4 sm:pb-2">
        <CardTitle className="text-muted-foreground text-xs font-medium sm:text-sm">
          {label}
        </CardTitle>
      </CardHeader>
      <CardContent className="px-3 pb-3 sm:px-4 sm:pb-4">
        <div className="text-xl font-bold tracking-tight sm:text-2xl">{value}</div>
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
export function MetricGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-4 grid grid-cols-2 gap-2 sm:my-6 sm:gap-3 md:grid-cols-3">{children}</div>
  )
}
