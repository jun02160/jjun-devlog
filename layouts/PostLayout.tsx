'use client'

import { ReactNode, useEffect, useState, useRef } from 'react'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog, Authors } from 'contentlayer/generated'
import Comments from '@/components/Comments'
import Link from '@/components/Link'
import Image from '@/components/Image'
import siteMetadata from '@/data/siteMetadata'
import ScrollTopAndComment from '@/components/ScrollTopAndComment'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { Calendar, Clock, User, ArrowLeft, ArrowRight, ChevronRight, Sparkles } from 'lucide-react'
import { formatDate } from 'pliny/utils/formatDate'

const postDateTemplate: Intl.DateTimeFormatOptions = {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
}

interface LayoutProps {
  content: CoreContent<Blog>
  authorDetails: CoreContent<Authors>[]
  next?: { path: string; title: string }
  prev?: { path: string; title: string }
  relatedPosts?: CoreContent<Blog>[]
  children: ReactNode
}

const TableOfContents = ({ toc, activeId, maxDepth = 3 }) => (
  <nav>
    <h3 className="text-muted-foreground flex items-center gap-2 text-xs font-bold tracking-widest uppercase">
      <span className="bg-border h-px flex-1" />
      On this page
      <span className="bg-border h-px flex-1" />
    </h3>
    <ul className="mt-3 space-y-1 text-sm">
      {toc
        .filter((t) => t.depth >= 2 && t.depth <= maxDepth)
        .map((item) => {
          const isActive = activeId === item.url.slice(1)
          return (
            <li key={item.url} style={{ marginLeft: (item.depth - 2) * 12 }}>
              <a
                href={item.url}
                className={cn(
                  'block rounded-md px-3 py-2 leading-snug transition-all',
                  isActive
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                {item.value}
              </a>
            </li>
          )
        })}
    </ul>
  </nav>
)

export default function PostLayout({
  content,
  authorDetails,
  next,
  prev,
  relatedPosts,
  children,
}: LayoutProps) {
  const {
    path,
    slug,
    date,
    title,
    tags,
    categories,
    summary,
    toc,
    readingTime,
    dropCap = false,
    tocMaxDepth = 3,
  } = content
  const basePath = path.split('/')[0]
  const tocRef = useRef(null)
  const [activeId, setActiveId] = useState('')
  const [isTocSticky, setIsTocSticky] = useState(false)

  // TOC Intersection Observer Logic
  useEffect(() => {
    const handleObserver = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(handleObserver, {
      rootMargin: '-80px 0px -70% 0px',
    })

    const elements = document.querySelectorAll('.prose h2, .prose h3')
    elements.forEach((elem) => observer.observe(elem))

    return () => observer.disconnect()
  }, [])

  // Sticky TOC Logic
  useEffect(() => {
    if (!tocRef.current) return
    const observer = new IntersectionObserver(([entry]) => setIsTocSticky(!entry.isIntersecting), {
      rootMargin: '-80px 0px 0px 0px',
    })
    observer.observe(tocRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <ScrollTopAndComment />
      <article>
        {/* Hero Header with Gradient */}
        <header className="relative overflow-hidden pt-8 pb-10 sm:pt-12 sm:pb-16">
          {/* Background decoration - hidden on mobile for cleaner look */}
          <div className="absolute inset-0 -z-10 hidden sm:block">
            <div className="bg-primary/5 absolute top-0 left-1/4 h-72 w-72 rounded-full blur-3xl" />
            <div className="bg-accent/5 absolute right-1/4 bottom-0 h-72 w-72 rounded-full blur-3xl" />
          </div>

          <div className="mx-auto max-w-3xl space-y-4 text-center sm:space-y-6">
            {/* Category breadcrumb */}
            {categories && categories.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-0.5 text-xs sm:gap-1 sm:text-sm">
                <Link href="/" className="text-muted-foreground hover:text-primary">
                  Home
                </Link>
                {categories[0].split('>').map((cat, index, array) => (
                  <span key={index} className="flex items-center">
                    <ChevronRight className="text-muted-foreground/50 mx-0.5 h-3 w-3 sm:mx-1 sm:h-4 sm:w-4" />
                    <span
                      className={cn(
                        'transition-colors',
                        index === array.length - 1
                          ? 'text-primary font-medium'
                          : 'text-muted-foreground hover:text-foreground'
                      )}
                    >
                      {cat.trim()}
                    </span>
                  </span>
                ))}
              </div>
            )}

            {/* Title */}
            <h1 className="text-foreground text-2xl leading-tight font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              {title}
            </h1>

            {/* Meta info */}
            <div className="text-muted-foreground flex flex-wrap items-center justify-center gap-2 text-xs sm:gap-4 sm:text-sm">
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                {new Date(date).toLocaleDateString(siteMetadata.locale, postDateTemplate)}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                {readingTime.text}
              </span>
              {authorDetails.map((author) => (
                <span key={author.name} className="inline-flex items-center gap-1">
                  {author.avatar ? (
                    <Image
                      src={author.avatar}
                      width={18}
                      height={18}
                      alt="avatar"
                      className="ring-border h-4 w-4 rounded-full ring-1 sm:h-5 sm:w-5"
                    />
                  ) : (
                    <User className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  )}
                  {author.name}
                </span>
              ))}
            </div>

            {/* Tags */}
            {tags && tags.length > 0 && (
              <div className="flex flex-wrap justify-center gap-1.5 pt-1 sm:gap-2 sm:pt-2">
                {tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="bg-primary/10 text-primary hover:bg-primary/20 text-[10px] sm:text-xs"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </header>

        <div className="mx-auto max-w-5xl">
          <div className="lg:grid lg:grid-cols-12 lg:gap-x-8 xl:gap-x-12">
            {/* Main content */}
            <div className="min-w-0 lg:col-span-9 lg:pl-4">
              {/* Summary callout */}
              {summary && (
                <div className="from-primary/5 to-accent/5 relative mb-8 overflow-hidden rounded-xl bg-gradient-to-br p-4 sm:mb-12 sm:rounded-2xl sm:p-6">
                  <div className="bg-primary/10 absolute -top-8 -right-8 hidden h-24 w-24 rounded-full blur-2xl sm:block" />
                  <p className="text-foreground/80 relative text-base leading-relaxed sm:text-lg">
                    {summary}
                  </p>
                </div>
              )}

              {/* Mobile TOC */}
              {toc && toc.length > 0 && (
                <div
                  ref={tocRef}
                  className="bg-muted/30 mb-8 max-h-[50vh] overflow-x-hidden overflow-y-auto rounded-xl p-3 sm:mb-12 sm:p-4 lg:hidden"
                >
                  <TableOfContents toc={toc} activeId={activeId} maxDepth={tocMaxDepth} />
                </div>
              )}

              {/* Article body */}
              <div
                className={cn(
                  'prose prose-sm dark:prose-invert sm:prose-base max-w-none pb-8 sm:pb-12',
                  !dropCap && 'no-drop-cap'
                )}
              >
                {children}
              </div>
            </div>

            {/* Desktop TOC sidebar */}
            <aside
              className={cn(
                'sticky top-24 col-span-3 hidden max-h-[calc(100vh-8rem)] overflow-y-auto transition-all duration-300',
                isTocSticky ? 'opacity-100' : 'pointer-events-none opacity-0',
                'lg:block'
              )}
            >
              {toc && toc.length > 0 && (
                <TableOfContents toc={toc} activeId={activeId} maxDepth={tocMaxDepth} />
              )}
            </aside>
          </div>
        </div>

        {/* Related Posts Section */}
        {relatedPosts && relatedPosts.length > 0 && (
          <div className="mx-auto max-w-3xl pt-6 sm:pt-8">
            <div className="border-border bg-card rounded-xl border p-4 sm:rounded-2xl sm:p-6">
              <div className="mb-4 flex items-center gap-2 sm:mb-6">
                <Sparkles className="text-primary h-4 w-4 sm:h-5 sm:w-5" />
                <h2 className="text-base font-bold sm:text-lg">Related Posts</h2>
              </div>
              <div className="space-y-2 sm:space-y-3">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group border-border/50 hover:border-primary/30 hover:bg-muted/30 block rounded-lg border-l-2 py-2.5 pr-3 pl-3 transition-colors duration-150 sm:py-3 sm:pr-4 sm:pl-4"
                  >
                    <h3 className="group-hover:text-primary text-sm font-semibold transition-colors duration-150 sm:text-base">
                      {post.title}
                    </h3>
                    <div className="text-muted-foreground mt-1 flex flex-wrap items-center gap-2 text-xs sm:gap-3 sm:text-sm">
                      <span>{formatDate(post.date, siteMetadata.locale)}</span>
                      {post.tags && post.tags[0] && (
                        <Badge
                          variant="secondary"
                          className="bg-secondary/50 text-secondary-foreground text-[10px] sm:text-xs"
                        >
                          {post.tags[0]}
                        </Badge>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer navigation */}
        <div className="mx-auto max-w-3xl">
          <Separator className="my-6 sm:my-8" />
          <footer className="space-y-6 sm:space-y-8">
            {/* Prev/Next navigation */}
            <div className="grid gap-3 sm:gap-4 md:grid-cols-2">
              {prev && prev.path && (
                <Link
                  href={`/${prev.path}`}
                  className="group border-border hover:border-primary/20 hover:bg-primary/5 flex flex-col gap-1.5 rounded-lg border p-3 transition-colors duration-150 sm:gap-2 sm:rounded-xl sm:p-4"
                >
                  <span className="text-muted-foreground inline-flex items-center gap-1 text-[10px] sm:text-xs">
                    <ArrowLeft className="h-2.5 w-2.5 transition-transform duration-150 group-hover:-translate-x-0.5 sm:h-3 sm:w-3" />
                    Previous
                  </span>
                  <span className="group-hover:text-primary text-sm font-semibold transition-colors duration-150 sm:text-base">
                    {prev.title}
                  </span>
                </Link>
              )}
              {!prev && <div className="hidden md:block" />}
              {next && next.path && (
                <Link
                  href={`/${next.path}`}
                  className="group border-border hover:border-primary/20 hover:bg-primary/5 flex flex-col items-end gap-1.5 rounded-lg border p-3 text-right transition-colors duration-150 sm:gap-2 sm:rounded-xl sm:p-4"
                >
                  <span className="text-muted-foreground inline-flex items-center gap-1 text-[10px] sm:text-xs">
                    Next
                    <ArrowRight className="h-2.5 w-2.5 transition-transform duration-150 group-hover:translate-x-0.5 sm:h-3 sm:w-3" />
                  </span>
                  <span className="group-hover:text-primary text-sm font-semibold transition-colors duration-150 sm:text-base">
                    {next.title}
                  </span>
                </Link>
              )}
            </div>
          </footer>

          {/* Comments */}
          {siteMetadata.comments && (
            <div className="pt-12 pb-6" id="comment">
              <Comments slug={slug} />
            </div>
          )}
        </div>
      </article>
    </>
  )
}
