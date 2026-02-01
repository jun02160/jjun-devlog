import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowDown, ArrowUp, Minus } from 'lucide-react'

interface MetricProps {
  label: string
  value: string
  trend?: string
  trendDir?: 'up' | 'down' | 'neutral'
}

export function Metric({ label, value, trend, trendDir }: MetricProps) {
  return (
    <Card className="m-2 inline-block w-full align-top md:max-w-xs">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{label}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {trend && (
          <p className="text-muted-foreground mt-1 flex items-center text-xs">
            {trendDir === 'up' && <ArrowUp className="mr-1 h-3 w-3 text-green-500" />}
            {trendDir === 'down' && <ArrowDown className="mr-1 h-3 w-3 text-red-500" />}
            {trendDir === 'neutral' && <Minus className="mr-1 h-3 w-3 text-gray-500" />}
            {trend}
          </p>
        )}
      </CardContent>
    </Card>
  )
}
