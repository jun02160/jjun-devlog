import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { ExternalLink } from 'lucide-react'

interface LinkCardProps {
  href: string
  title: string
  description?: string
  hostname?: string
}

export function LinkCard({ href, title, description, hostname }: LinkCardProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group my-4 block no-underline"
    >
      <Card className="hover:bg-muted/50 transition-colors">
        <CardContent className="flex items-start gap-4 p-4">
          <div className="flex-1">
            <h4 className="decoration-primary flex items-center gap-2 font-semibold underline-offset-4 group-hover:underline">
              {title}
              <ExternalLink className="text-muted-foreground h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
            </h4>
            {description && (
              <p className="text-muted-foreground mt-1 line-clamp-2 text-sm">{description}</p>
            )}
            {hostname && <p className="text-muted-foreground mt-2 text-xs">{hostname}</p>}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
