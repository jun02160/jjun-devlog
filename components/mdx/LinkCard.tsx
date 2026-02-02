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
      className="group my-3 block no-underline sm:my-4"
    >
      <Card className="border-border/50 hover:border-primary/20 hover:bg-muted/30 transition-all duration-150">
        <CardContent className="flex items-start gap-3 p-3 sm:gap-4 sm:p-4">
          <div className="min-w-0 flex-1">
            <h4 className="decoration-primary flex items-center gap-1.5 text-sm font-semibold underline-offset-4 group-hover:underline sm:gap-2 sm:text-base">
              <span className="truncate">{title}</span>
              <ExternalLink className="text-muted-foreground h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100 sm:h-3.5 sm:w-3.5" />
            </h4>
            {description && (
              <p className="text-muted-foreground mt-1 line-clamp-2 text-xs sm:text-sm">
                {description}
              </p>
            )}
            {hostname && (
              <p className="text-muted-foreground mt-1.5 text-[10px] sm:mt-2 sm:text-xs">
                {hostname}
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
