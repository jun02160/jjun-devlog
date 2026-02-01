'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { slug } from 'github-slugger'
import { formatDate } from 'pliny/utils/formatDate'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import Link from '@/components/Link'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Search } from 'lucide-react'
import { Input } from '@/components/ui/input' // I need to create Input or just use native

interface PaginationProps {
  totalPages: number
  currentPage: number
}
interface CardLayoutProps {
  posts: CoreContent<Blog>[]
  title: string
  initialDisplayPosts?: CoreContent<Blog>[]
  pagination?: PaginationProps
}

function Pagination({ totalPages, currentPage }: PaginationProps) {
  const pathname = usePathname()
  const basePath = pathname
    .replace(/^\//, '')
    .replace(/\/page\/\d+\/?$/, '')
    .replace(/\/$/, '')
  const prevPage = currentPage - 1 > 0
  const nextPage = currentPage + 1 <= totalPages

  return (
    <div className="space-y-2 pt-6 pb-8 md:space-y-5">
      <nav className="flex justify-between">
        {!prevPage && (
          <button className="cursor-auto disabled:opacity-50" disabled={!prevPage}>
            Previous
          </button>
        )}
        {prevPage && (
          <Link
            href={currentPage - 1 === 1 ? `/${basePath}/` : `/${basePath}/page/${currentPage - 1}`}
            rel="prev"
          >
            Previous
          </Link>
        )}
        <span>
          {currentPage} of {totalPages}
        </span>
        {!nextPage && (
          <button className="cursor-auto disabled:opacity-50" disabled={!nextPage}>
            Next
          </button>
        )}
        {nextPage && (
          <Link href={`/${basePath}/page/${currentPage + 1}`} rel="next">
            Next
          </Link>
        )}
      </nav>
    </div>
  )
}

export default function CardLayout({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
}: CardLayoutProps) {
  const [searchValue, setSearchValue] = useState('')
  const filteredPosts = posts.filter((post) => {
    const searchContent = post.title + post.summary + post.tags?.join(' ')
    return searchContent.toLowerCase().includes(searchValue.toLowerCase())
  })

  // If initialDisplayPosts exist, display it if no search
  const displayPosts =
    initialDisplayPosts.length > 0 && !searchValue ? initialDisplayPosts : filteredPosts

  return (
    <>
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        <div className="space-y-2 pt-6 pb-8 md:space-y-5">
          <h1 className="text-3xl leading-9 font-extrabold tracking-tight text-gray-900 sm:text-4xl sm:leading-10 md:text-6xl md:leading-14 dark:text-gray-100">
            {title}
          </h1>
          <div className="relative max-w-lg">
            <input
              aria-label="Search articles"
              type="text"
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search articles"
              className="focus:border-primary-500 focus:ring-primary-500 block w-full rounded-md border border-gray-300 bg-white px-4 py-2 text-gray-900 dark:border-gray-900 dark:bg-gray-800 dark:text-gray-100"
            />
            <Search className="absolute top-3 right-3 h-5 w-5 text-gray-400 dark:text-gray-300" />
          </div>
        </div>

        <div className="py-12">
          {!filteredPosts.length && 'No posts found.'}
          <div className="grid gap-8 sm:grid-cols-2 lg:gap-10">
            {displayPosts.map((post) => {
              const { path, date, title, summary, tags } = post
              return (
                <Card
                  key={path}
                  className="hover:bg-muted/30 flex h-full flex-col transition-colors"
                >
                  <CardHeader>
                    <div className="mb-2 flex items-start justify-between">
                      <span className="text-muted-foreground text-xs font-medium">
                        <time dateTime={date}>{formatDate(date, siteMetadata.locale)}</time>
                      </span>
                      {tags?.[0] && (
                        <Badge variant="secondary" className="text-[10px] font-bold uppercase">
                          {tags[0]}
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-xl">
                      <Link
                        href={`/${path}`}
                        className="decoration-primary underline-offset-4 hover:underline"
                      >
                        {title}
                      </Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <CardDescription className="text-muted-foreground/90 line-clamp-3 text-sm leading-relaxed">
                      {summary}
                    </CardDescription>
                  </CardContent>
                  <CardFooter className="pt-0">
                    <Link
                      href={`/${path}`}
                      className="text-primary hover:text-primary/80 flex items-center gap-1 text-sm font-medium"
                    >
                      Read more <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </CardFooter>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
      {pagination && pagination.totalPages > 1 && !searchValue && (
        <Pagination currentPage={pagination.currentPage} totalPages={pagination.totalPages} />
      )}
    </>
  )
}
