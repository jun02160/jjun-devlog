import { ReactNode } from 'react'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog, Authors } from 'contentlayer/generated'
import Comments from '@/components/Comments'
import Link from '@/components/Link'
import PageTitle from '@/components/PageTitle'
import SectionContainer from '@/components/SectionContainer'
import Image from '@/components/Image'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'
import ScrollTopAndComment from '@/components/ScrollTopAndComment'
import { Badge } from '@/components/ui/badge'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

const editUrl = (path) => `${siteMetadata.siteRepo}/blob/main/data/${path}`
const discussUrl = (path) =>
  `https://mobile.twitter.com/search?q=${encodeURIComponent(`${siteMetadata.siteUrl}/${path}`)}`

const postDateTemplate: Intl.DateTimeFormatOptions = {
  weekday: 'long',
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

export default function PostLayout({
  content,
  authorDetails,
  next,
  prev,
  relatedPosts,
  children,
}: LayoutProps) {
  const { filePath, path, slug, date, title, tags, category, readingTime, summary, toc } = content
  const basePath = path.split('/')[0]

  return (
    <SectionContainer>
      <ScrollTopAndComment />
      <article className="mx-auto max-w-[720px]">
        <header className="pt-12 pb-12 text-center">
          <div className="space-y-6">
            {/* Category Breadcrumbs */}
            {category && (
              <div className="text-muted-foreground flex items-center justify-center gap-2 text-xs font-bold tracking-widest uppercase">
                {category.split('>').map((cat, index, array) => (
                  <span key={index} className="flex items-center">
                    <span className="hover:text-primary cursor-default transition-colors">
                      {cat.trim()}
                    </span>
                    {index < array.length - 1 && (
                      <span className="text-muted-foreground/40 mx-2">/</span>
                    )}
                  </span>
                ))}
              </div>
            )}

            {/* Title */}
            <div>
              <h1 className="text-foreground text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl leading-tight">
                {title}
              </h1>
            </div>

            {/* Meta: Date, Time, Author */}
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm font-medium text-muted-foreground">
              <time dateTime={date}>
                {new Date(date).toLocaleDateString(siteMetadata.locale, postDateTemplate)}
              </time>
              <span>•</span>
              <span>{readingTime?.text}</span>
              {authorDetails.length > 0 && (
                <>
                  <span>•</span>
                  <div className="flex items-center gap-2">
                    {authorDetails.map((author) => (
                      <span key={author.name} className="flex items-center gap-1.5">
                        {author.avatar && (
                          <Image
                            src={author.avatar}
                            width={20}
                            height={20}
                            alt="avatar"
                            className="h-5 w-5 rounded-full"
                          />
                        )}
                        <span className="text-foreground">{author.name}</span>
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-1 mb-8 pt-6">
            {tags && tags.map((tag) => <Tag key={tag} text={tag} />)}
          </div>

        </header>



        {/* Summary Section (Shallow) */}
        {summary && (
          <div className="mb-12 border-l-4 border-accent bg-muted/20 py-6 px-6 rounded-r-lg">
            <span className="block mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground/70">
              Executive Summary
            </span>
            <p className="text-foreground/90 text-lg leading-relaxed italic">
              {summary}
            </p>
          </div>
        )}

        {/* Table of Contents (Minimal List) */}
        {toc && toc.length > 0 && (
          <div className="mb-12">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-muted-foreground/70">
              Table of Contents
            </h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground/80">
              {toc
                .filter((t) => t.depth <= 3)
                .map((item) => (
                  <li key={item.url} style={{ marginLeft: (item.depth - 1) * 12 }}>
                    <a
                      href={item.url}
                      className="hover:text-primary underline-offset-4 hover:underline transition-colors"
                    >
                      {item.value}
                    </a>
                  </li>
                ))}
            </ul>
            <Separator className="mt-8 opacity-50" />
          </div>
        )}

        <div className="prose dark:prose-invert max-w-none pt-4 pb-12">
          {children}
        </div>

        {/* Post Footer (Tags, Share, Edit) */}
        <Separator className="mb-8" />

        {/* Related Posts */}
        {relatedPosts && relatedPosts.length > 0 && (
          <div className="py-12 border-t border-border">
            <h2 className="mb-8 text-2xl font-bold tracking-tight">Read Next</h2>
            <div className="grid grid-cols-1 gap-6">
              {relatedPosts.map((post) => (
                <div key={post.path} className="group flex flex-col gap-1">
                  <h3 className="text-lg font-bold group-hover:text-primary transition-colors">
                    <Link href={`/${post.path}`}>{post.title}</Link>
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString(siteMetadata.locale)}
                    </time>
                    <span>•</span>
                    <span>{post.tags?.[0]}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {siteMetadata.comments && (
          <div className="pt-6 pb-6 text-center text-gray-700 dark:text-gray-300" id="comment">
            <Comments slug={slug} />
          </div>
        )}

        {/* Navigation */}
        <footer>
          <div className="flex flex-col gap-4 py-8 md:flex-row md:justify-between border-t border-border mt-8">
            {prev && prev.path && (
              <div className="flex flex-col gap-1 items-start max-w-xs">
                <span className="text-xs tracking-wide text-muted-foreground uppercase">
                  Previous
                </span>
                <Link href={`/${prev.path}`} className="text-primary hover:underline font-bold text-lg leading-tight">
                  {prev.title}
                </Link>
              </div>
            )}
            {prev && !next && <div />} {/* Spacer if only prev */}

            {next && next.path && (
              <div className="flex flex-col gap-1 items-end max-w-xs text-right ml-auto">
                <span className="text-xs tracking-wide text-muted-foreground uppercase">
                  Next
                </span>
                <Link href={`/${next.path}`} className="text-primary hover:underline font-bold text-lg leading-tight">
                  {next.title}
                </Link>
              </div>
            )}
          </div>
          <div className="pt-8 text-center">
            <Link
              href={`/${basePath}`}
              className="text-primary hover:text-primary/80 font-medium"
            >
              &larr; Back to the blog
            </Link>
          </div>
        </footer>
      </article>
    </SectionContainer>
  )
}
