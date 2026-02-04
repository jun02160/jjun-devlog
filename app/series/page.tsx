import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer'
import { allBlogs } from 'contentlayer/generated'
import { genPageMetadata } from 'app/seo'
import Link from '@/components/Link'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Layers } from 'lucide-react'
import { slug } from 'github-slugger'

export const metadata = genPageMetadata({ title: 'Series' })

export default function SeriesPage() {
  const posts = allCoreContent(sortPosts(allBlogs))
  const seriesMapping = {} as Record<string, number>

  posts.forEach((post) => {
    if (post.series) {
      if (seriesMapping[post.series]) {
        seriesMapping[post.series] += 1
      } else {
        seriesMapping[post.series] = 1
      }
    }
  })

  const seriesKeys = Object.keys(seriesMapping)

  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-700">
      <div className="space-y-2 pt-6 pb-8 md:space-y-5">
        <h1 className="text-3xl leading-9 font-extrabold tracking-tight text-gray-900 sm:text-4xl sm:leading-10 md:text-6xl md:leading-14 dark:text-gray-100">
          Series
        </h1>
        <p className="text-lg leading-7 text-gray-500 dark:text-gray-400">
          Deep dives into specific topics.
        </p>
      </div>
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {seriesKeys.map((series) => (
            <Link key={series} href={`/series/${slug(series)}`} className="block">
              <Card className="hover:bg-muted/50 transition-colors">
                <CardHeader>
                  <div className="mb-2 flex items-center gap-2">
                    <Layers className="text-primary h-5 w-5" />
                    <span className="text-muted-foreground text-sm font-medium">
                      {seriesMapping[series]} posts
                    </span>
                  </div>
                  <CardTitle className="text-xl">{series}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Browse all articles in the {series} series.</CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
          {seriesKeys.length === 0 && (
            <div className="text-muted-foreground col-span-2 py-12 text-center">
              No series found yet.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
