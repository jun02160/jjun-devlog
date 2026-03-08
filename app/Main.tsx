'use client'

import { useState, useMemo } from 'react'
import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'
import { formatDate } from 'pliny/utils/formatDate'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Sparkles, Clock, ChevronRight } from 'lucide-react'
import { Sidebar, MobileSidebar } from '@/components/sidebar'
import { CommandMenu } from '@/components/CommandMenu'

type Post = {
  slug: string
  title: string
  date: string
  summary?: string
  tags?: string[]
  images?: string[]
  categories?: string[]
  path: string
}

type MainProps = {
  posts: Post[]
  featuredPosts: Post[]
  categoryData: Record<string, number>
  tagCount: number
}

const FeaturedCard = ({ post, isMain = false }) => (
  <Link
    href={`/blog/${post.slug}`}
    className={`group relative flex flex-col overflow-hidden rounded-2xl transition-all duration-200 ease-out hover:-translate-y-0.5 ${
      isMain
        ? 'from-primary/8 via-primary/4 to-accent/4 col-span-full bg-gradient-to-br p-8 hover:shadow-lg md:col-span-1 md:row-span-2'
        : 'bg-card ring-border/50 hover:ring-primary/20 p-6 ring-1 hover:shadow-md'
    }`}
    style={{ boxShadow: 'none' }}
  >
    {/* Decorative elements for main card - subtle */}
    {isMain && (
      <>
        <div className="bg-primary/8 group-hover:bg-primary/12 absolute -top-10 -right-10 h-40 w-40 rounded-full blur-3xl transition-all duration-500" />
        <div className="bg-accent/8 group-hover:bg-accent/12 absolute -bottom-10 -left-10 h-32 w-32 rounded-full blur-3xl transition-all duration-500" />
      </>
    )}

    <div className="relative z-10 flex flex-1 flex-col">
      {/* Tags & Date */}
      <div className="mb-4 flex items-center gap-2">
        {post.tags && post.tags[0] && (
          <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-0">
            {post.tags[0]}
          </Badge>
        )}
        <span className="text-muted-foreground text-xs">
          {formatDate(post.date, siteMetadata.locale)}
        </span>
      </div>

      {/* Title */}
      <h2
        className={`group-hover:text-primary font-bold tracking-tight transition-colors ${
          isMain ? 'mb-3 text-2xl md:text-3xl' : 'mb-2 text-xl'
        }`}
      >
        {post.title}
      </h2>

      {/* Summary */}
      <p className={`text-muted-foreground ${isMain ? 'line-clamp-3' : 'line-clamp-2 text-sm'}`}>
        {post.summary}
      </p>

      {/* Read more */}
      <div className="mt-auto pt-4">
        <span className="text-primary inline-flex items-center gap-1 text-sm font-medium">
          Read article
          <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
        </span>
      </div>
    </div>
  </Link>
)

const LatestPostItem = ({ post }) => (
  <Link
    href={`/blog/${post.slug}`}
    className="group hover:bg-secondary/60 relative block cursor-pointer rounded-xl py-5 transition-colors duration-150"
  >
    <div className="flex flex-col gap-3 px-4 md:flex-row md:items-start md:gap-6">
      {/* Date badge */}
      <div className="shrink-0">
        <div className="bg-muted text-muted-foreground inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium">
          <Clock className="h-3 w-3" />
          {formatDate(post.date, siteMetadata.locale)}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 space-y-2">
        <div className="flex items-start justify-between gap-4">
          <h3 className="group-hover:text-primary text-lg font-semibold tracking-tight transition-colors duration-150">
            {post.title}
          </h3>
          <ChevronRight className="text-muted-foreground group-hover:text-primary mt-1 h-4 w-4 shrink-0 opacity-0 transition-all duration-150 group-hover:translate-x-0.5 group-hover:opacity-100" />
        </div>

        {post.summary && (
          <p className="text-muted-foreground line-clamp-2 text-sm">{post.summary}</p>
        )}

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {post.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="bg-secondary text-secondary-foreground rounded-md px-2 py-0.5 text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>

    {/* Bottom border with subtle animation */}
    <div className="bg-border group-hover:bg-primary/20 absolute right-4 bottom-0 left-4 h-px transition-colors duration-200" />
  </Link>
)

export default function Main({ posts, featuredPosts, categoryData, tagCount }: MainProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [commandOpen, setCommandOpen] = useState(false)
  const [visiblePosts, setVisiblePosts] = useState(5)

  const filteredPosts = useMemo(() => {
    if (!selectedCategory) return posts
    return posts.filter(
      (post) => post.categories && post.categories.some((cat) => cat.startsWith(selectedCategory))
    )
  }, [posts, selectedCategory])

  const latestPosts = filteredPosts.slice(0, visiblePosts)
  const lastUpdated = posts.length > 0 ? posts[0].date : new Date().toISOString()

  const loadMore = () => {
    setVisiblePosts((prev) => prev + 5)
  }

  return (
    <>
      <CommandMenu open={commandOpen} setOpen={setCommandOpen} />
      <div className="flex gap-12">
        <Sidebar
          postCount={posts.length}
          tagCount={tagCount}
          lastUpdated={lastUpdated}
          categoryData={categoryData}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onSearchOpen={() => setCommandOpen(true)}
        />
        <main className="min-w-0 flex-1 pb-16">
          {/* Mobile header */}
          <div className="mb-6 flex items-center justify-between lg:hidden">
            <h1 className="text-2xl font-bold">{siteMetadata.headerTitle}</h1>
            <MobileSidebar
              categoryData={categoryData}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onSearchOpen={() => setCommandOpen(true)}
            />
          </div>

          <div className="space-y-10">
            {/* Featured Section */}
            {!selectedCategory && featuredPosts.length > 0 && (
              <section className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 flex h-8 w-8 items-center justify-center rounded-lg">
                    <Sparkles className="text-primary h-4 w-4" />
                  </div>
                  <h2 className="text-xl font-bold">Featured</h2>
                </div>

                <div
                  className={`grid gap-4 ${
                    featuredPosts.length === 1
                      ? 'grid-cols-1'
                      : featuredPosts.length === 2
                        ? 'md:grid-cols-2'
                        : 'md:grid-cols-2 md:grid-rows-2'
                  }`}
                >
                  {featuredPosts.slice(0, 3).map((post, index) => (
                    <FeaturedCard
                      key={post.slug}
                      post={post}
                      isMain={index === 0 && featuredPosts.length >= 2}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Latest Posts Section */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-muted flex h-8 w-8 items-center justify-center rounded-lg">
                    <Clock className="text-muted-foreground h-4 w-4" />
                  </div>
                  <h2 className="text-xl font-bold">
                    {selectedCategory ? selectedCategory.split(' > ').pop() : 'Latest'}
                  </h2>
                  {selectedCategory && (
                    <button
                      onClick={() => setSelectedCategory(null)}
                      className="text-muted-foreground hover:text-foreground text-xs"
                    >
                      (Clear)
                    </button>
                  )}
                </div>
                <Link
                  href="/tags"
                  className="text-muted-foreground hover:text-primary text-sm font-medium transition-colors"
                >
                  View all →
                </Link>
              </div>

              <div className="-mx-4 divide-y divide-transparent">
                {!latestPosts.length && (
                  <p className="text-muted-foreground py-10 text-center">No posts found.</p>
                )}
                {latestPosts.map((post) => (
                  <LatestPostItem key={post.slug} post={post} />
                ))}
              </div>
            </section>

            {/* Load more button */}
            {filteredPosts.length > visiblePosts && (
              <div className="pt-4 text-center">
                <button
                  onClick={loadMore}
                  className="bg-primary/10 text-primary hover:bg-primary/20 inline-flex items-center gap-2 rounded-full px-6 py-2 text-sm font-medium transition-colors"
                >
                  Load more posts
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  )
}
