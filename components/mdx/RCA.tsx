import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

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
          'flex flex-row items-center justify-between gap-2 px-3 py-2 sm:px-4 sm:py-3',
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
      <CardContent className="px-3 py-2 text-xs sm:px-4 sm:py-3 sm:text-sm">{children}</CardContent>
    </Card>
  )
}
