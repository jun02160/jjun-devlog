import Link from './Link'
import { Badge } from '@/components/ui/badge'
import { ArrowRight } from 'lucide-react'

const Card = ({ title, description, href, categories, tags }) => (
  <Link
    href={href}
    className="group bg-card text-card-foreground relative flex h-full flex-col rounded-lg border p-6 shadow-sm transition-all hover:shadow-md"
  >
    <div className="flex-1">
      <h2 className="group-hover:text-primary mb-3 text-2xl leading-8 font-bold tracking-tight">
        {title}
      </h2>
      <p className="prose mb-4 max-w-none text-gray-500 dark:text-gray-400">{description}</p>
      <div className="flex flex-wrap gap-2">
        {categories && categories.length > 0 && (
          <Badge variant="secondary">{categories[0].split(' > ').pop()}</Badge>
        )}
        {tags && tags.slice(0, 2).map((tag) => <Badge key={tag}>{tag}</Badge>)}
      </div>
    </div>
    <div className="mt-6">
      <span className="text-primary inline-flex items-center gap-1 text-sm font-medium">
        Read
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </div>
  </Link>
)

export default Card
