import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface RcaRootProps {
  children: React.ReactNode
}

export function RcaRoot({ children }: RcaRootProps) {
  return <div className="my-6 space-y-4">{children}</div>
}

interface RcaItemProps {
  title: string
  result: 'success' | 'failure' | 'in-progress' | 'prevention'
  children: React.ReactNode
}

export function RcaItem({ title, result, children }: RcaItemProps) {
  let badgeVariant: 'default' | 'destructive' | 'secondary' | 'outline' = 'outline'

  switch (result) {
    case 'success':
      badgeVariant = 'default'
      /* green usually, but generic default is ok */ break
    case 'failure':
      badgeVariant = 'destructive'
      break
    case 'in-progress':
      badgeVariant = 'secondary'
      break
    case 'prevention':
      badgeVariant = 'outline'
      break
  }

  return (
    <Card>
      <CardHeader className="bg-muted/30 flex flex-row items-center justify-between px-4 py-3">
        <CardTitle className="text-sm font-semibold">{title}</CardTitle>
        <Badge variant={badgeVariant} className="text-[10px] uppercase">
          {result}
        </Badge>
      </CardHeader>
      <CardContent className="px-4 py-3 text-sm">{children}</CardContent>
    </Card>
  )
}
