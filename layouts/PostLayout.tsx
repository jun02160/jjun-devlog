'use client'

import { ReactNode, useEffect, useState, useRef } from 'react'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog, Authors } from 'contentlayer/generated'
import Comments from '@/components/Comments'
import Link from '@/components/Link'
import SectionContainer from '@/components/SectionContainer'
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

const TableOfContents = ({ toc, activeId }) => (
  <nav className="space-y-3">
    <h3 className="text-muted-foreground flex items-center gap-2 text-xs font-bold tracking-widest uppercase">
      <span className="bg-border h-px flex-1" />
      On this page
      <span className="bg-border h-px flex-1" />
    </h3>
    <ul className="space-y-2 text-sm">
      {toc
        .filter((t) => t.depth >= 2 && t.depth <= 3)
        .map((item) => {
          const isActive = activeId === item.url.slice(1)
          return (
            <li key={item.url} style={{ marginLeft: (item.depth - 2) * 12 }}>
              <a
                href={item.url}
                className={cn(
                  'block rounded-md px-3 py-1.5 transition-all',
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
  const { path, slug, date, title, tags, categories, summary, toc, readingTime } = content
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
    <SectionContainer>
      <ScrollTopAndComment />
      <article>
        {/* Hero Header with Gradient */}
        <header className="relative overflow-hidden pt-12 pb-16">
          {/* Background decoration */}
          <div className="absolute inset-0 -z-10">
            <div className="bg-primary/5 absolute top-0 left-1/4 h-72 w-72 rounded-full blur-3xl" />
            <div className="bg-accent/5 absolute right-1/4 bottom-0 h-72 w-72 rounded-full blur-3xl" />
          </div>

          <div className="mx-auto max-w-3xl space-y-6 text-center">
            {/* Category breadcrumb */}
            {categories && categories.length > 0 && (
              <div className="flex items-center justify-center gap-1 text-sm">
                <Link href="/" className="text-muted-foreground hover:text-primary">
                  Home
                </Link>
                {categories[0].split('>').map((cat, index, array) => (
                  <span key={index} className="flex items-center">
                    <ChevronRight className="text-muted-foreground/50 mx-1 h-4 w-4" />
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
            <h1 className="text-foreground text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">
              {title}
            </h1>

            {/* Meta info */}
            <div className="text-muted-foreground flex flex-wrap items-center justify-center gap-4 text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {new Date(date).toLocaleDateString(siteMetadata.locale, postDateTemplate)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {readingTime.text}
              </span>
              {authorDetails.map((author) => (
                <span key={author.name} className="inline-flex items-center gap-1.5">
                  {author.avatar ? (
                    <Image
                      src={author.avatar}
                      width={20}
                      height={20}
                      alt="avatar"
                      className="ring-border h-5 w-5 rounded-full ring-1"
                    />
                  ) : (
                    <User className="h-4 w-4" />
                  )}
                  {author.name}
                </span>
              ))}
            </div>

            {/* Tags */}
            {tags && tags.length > 0 && (
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                {tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="bg-primary/10 text-primary hover:bg-primary/20"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </header>

        <div className="relative mx-auto max-w-5xl">
          <div className="grid grid-cols-12 gap-x-12">
            {/* Main content */}
            <div className="col-span-12 lg:col-span-9">
              {/* Summary callout */}
              {summary && (
                <div className="from-primary/5 to-accent/5 relative mb-12 overflow-hidden rounded-2xl bg-gradient-to-br p-6">
                  <div className="bg-primary/10 absolute -top-8 -right-8 h-24 w-24 rounded-full blur-2xl" />
                  <p className="text-foreground/80 relative text-lg leading-relaxed">{summary}</p>
                </div>
              )}

              {/* Mobile TOC */}
              {toc && toc.length > 0 && (
                <div ref={tocRef} className="bg-muted/30 mb-12 rounded-xl p-4 lg:hidden">
                  <TableOfContents toc={toc} activeId={activeId} />
                </div>
              )}

              {/* Article body */}
              <div className="prose prose-lg dark:prose-invert max-w-none pb-12">{children}</div>
            </div>

            {/* Desktop TOC sidebar */}
            <aside
              className={cn(
                'sticky top-24 col-span-3 hidden h-fit transition-all duration-300',
                isTocSticky ? 'opacity-100' : 'pointer-events-none opacity-0',
                'lg:block'
              )}
            >
              {toc && toc.length > 0 && <TableOfContents toc={toc} activeId={activeId} />}
            </aside>
          </div>
        </div>

        {/* Related Posts Section */}
        {relatedPosts && relatedPosts.length > 0 && (
          <div className="mx-auto max-w-3xl pt-8">
            <div className="border-border bg-card rounded-2xl border p-6">
              <div className="mb-6 flex items-center gap-2">
                <Sparkles className="text-primary h-5 w-5" />
                <h2 className="text-lg font-bold">Related Posts</h2>
              </div>
              <div className="space-y-3">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group border-border/50 hover:border-primary/30 hover:bg-muted/30 block rounded-lg border-l-2 py-3 pr-4 pl-4 transition-colors duration-150"
                  >
                    <h3 className="group-hover:text-primary font-semibold transition-colors duration-150">
                      {post.title}
                    </h3>
                    <div className="text-muted-foreground mt-1 flex items-center gap-3 text-sm">
                      <span>{formatDate(post.date, siteMetadata.locale)}</span>
                      {post.tags && post.tags[0] && (
                        <Badge
                          variant="secondary"
                          className="bg-secondary/50 text-secondary-foreground text-xs"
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
          <Separator className="my-8" />
          <footer className="space-y-8">
            {/* Prev/Next navigation */}
            <div className="grid gap-4 md:grid-cols-2">
              {prev && prev.path && (
                <Link
                  href={`/${prev.path}`}
                  className="group border-border hover:border-primary/20 hover:bg-primary/5 flex flex-col gap-2 rounded-xl border p-4 transition-colors duration-150"
                >
                  <span className="text-muted-foreground inline-flex items-center gap-1 text-xs">
                    <ArrowLeft className="h-3 w-3 transition-transform duration-150 group-hover:-translate-x-0.5" />
                    Previous
                  </span>
                  <span className="group-hover:text-primary font-semibold transition-colors duration-150">
                    {prev.title}
                  </span>
                </Link>
              )}
              {!prev && <div />}
              {next && next.path && (
                <Link
                  href={`/${next.path}`}
                  className="group border-border hover:border-primary/20 hover:bg-primary/5 flex flex-col items-end gap-2 rounded-xl border p-4 text-right transition-colors duration-150"
                >
                  <span className="text-muted-foreground inline-flex items-center gap-1 text-xs">
                    Next
                    <ArrowRight className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </span>
                  <span className="group-hover:text-primary font-semibold transition-colors duration-150">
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
    </SectionContainer>
  )
}
