import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { ExternalLink } from 'lucide-react'

interface LinkCardProps {
  readonly href: string
  readonly title: string
  readonly description?: string
  readonly hostname?: string
}

export function LinkCard({ href, title, description, hostname }: LinkCardProps) {
  return (
    <div className="not-prose my-3 sm:my-4">
      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group block no-underline"
      >
        <Card className="border-border/50 hover:border-primary/30 transition-all duration-150">
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <span className="decoration-primary text-primary text-sm leading-snug font-semibold underline underline-offset-4 sm:text-base">
                {title}
              </span>
              <ExternalLink className="text-muted-foreground mt-0.5 h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
            {description && (
              <p
                className="text-muted-foreground mt-2 line-clamp-2 text-xs leading-relaxed sm:text-sm"
                style={{ textDecoration: 'none' }}
              >
                {description}
              </p>
            )}
            {hostname && (
              <p
                className="text-muted-foreground/50 mt-3 text-[10px] sm:text-xs"
                style={{ textDecoration: 'none' }}
              >
                {hostname}
              </p>
            )}
          </CardContent>
        </Card>
      </Link>
    </div>
  )
}
