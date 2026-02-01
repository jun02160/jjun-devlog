'use client'

import Link from 'next/link'
import Image from 'next/image'
import { formatDate } from 'pliny/utils/formatDate'
import siteMetadata from '@/data/siteMetadata'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

type Post = {
  slug: string
  title: string
  date: string
  summary?: string
  tags?: string[]
  images?: string[]
  category?: string
}

type BentoGridProps = {
  posts: Post[]
  className?: string
}

export default function BentoGrid({ posts, className }: BentoGridProps) {
  if (posts.length === 0) return null

  // 최대 5개 포스트 사용 (1 large + 4 small)
  const [hero, ...rest] = posts.slice(0, 5)
  const gridPosts = rest.slice(0, 4)

  return (
    <section className={cn('space-y-6', className)}>
      {/* Section Header */}
      <div className="flex items-center gap-2">
        <Sparkles className="text-primary h-5 w-5" />
        <h2 className="text-xl font-bold">Featured</h2>
      </div>

      {/* Bento Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* Hero Card - Large */}
        <Link
          href={`/blog/${hero.slug}`}
          className="group from-primary/10 via-primary/5 ring-border/50 hover:ring-primary/30 relative col-span-full overflow-hidden rounded-2xl bg-gradient-to-br to-transparent p-6 ring-1 transition-all hover:shadow-lg md:col-span-2 md:row-span-2"
        >
          <div className="relative z-10 flex h-full min-h-[200px] flex-col justify-between md:min-h-[280px]">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="bg-primary/10 text-primary">
                  {hero.tags?.[0] || 'Featured'}
                </Badge>
                <span className="text-muted-foreground text-xs">
                  {formatDate(hero.date, siteMetadata.locale)}
                </span>
              </div>
              <h3 className="group-hover:text-primary text-2xl font-bold tracking-tight transition-colors md:text-3xl">
                {hero.title}
              </h3>
              {hero.summary && (
                <p className="text-muted-foreground line-clamp-2 md:line-clamp-3">{hero.summary}</p>
              )}
            </div>
            <div className="text-primary mt-4 flex items-center gap-1 text-sm font-medium">
              Read article
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
          {/* Background decoration */}
          <div className="bg-primary/5 group-hover:bg-primary/10 absolute -right-20 -bottom-20 h-60 w-60 rounded-full blur-3xl transition-all" />
        </Link>

        {/* Small Cards */}
        {gridPosts.map((post, index) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className={cn(
              'group bg-muted/30 ring-border/50 hover:bg-muted/50 hover:ring-border relative overflow-hidden rounded-xl p-5 ring-1 transition-all hover:shadow-md',
              index >= 2 && 'hidden lg:block'
            )}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="text-xs">
                  {post.tags?.[0] || 'Post'}
                </Badge>
                <span className="text-muted-foreground text-xs">
                  {formatDate(post.date, siteMetadata.locale)}
                </span>
              </div>
              <h3 className="group-hover:text-primary line-clamp-2 font-semibold tracking-tight transition-colors">
                {post.title}
              </h3>
              {post.summary && (
                <p className="text-muted-foreground line-clamp-2 text-sm">{post.summary}</p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
