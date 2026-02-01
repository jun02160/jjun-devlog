import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'
import { formatDate } from 'pliny/utils/formatDate'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles, Zap, Layers, FolderOpen } from 'lucide-react'

export default function Home({ posts, featuredPosts }) {
  const latestPosts = posts.slice(0, 6)

  return (
    <div className="space-y-32 pb-24">
      {/* Hero Section */}
      <section className="relative pt-24 pb-12 md:pt-32">
        <div className="max-w-3xl space-y-8">
          <div className="flex flex-wrap gap-4 pt-4">
            <Button asChild size="lg" className="h-12 rounded-full px-8 text-base font-bold">
              <Link href="/blog">Read Writings</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 rounded-full border-2 px-8 text-base font-bold"
            >
              <Link href="/about">About Me</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Section (Surface Layer) */}
      {featuredPosts.length > 0 && (
        <section className="bg-surface/50 rounded-3xl p-8 shadow-sm ring-1 ring-black/5 md:p-12 dark:bg-surface dark:ring-white/10">
          <div className="mb-10 flex items-end justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-primary">
                <Sparkles className="h-5 w-5" />
                <span className="text-xs font-bold tracking-widest uppercase">Featured</span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight">Curated Works</h2>
            </div>
            <Link
              href="/blog"
              className="text-muted-foreground hidden text-sm font-medium hover:text-foreground md:block"
            >
              View all posts &rarr;
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredPosts.map((post) => (
              <Card
                key={post.slug}
                className="bg-card group flex h-full flex-col overflow-hidden border-none shadow-md transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="h-2 w-full bg-gradient-to-r from-primary/80 to-primary/20" />
                <CardHeader className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="border-primary/20 bg-primary/5 text-primary">
                      {post.tags?.[0] || 'Article'}
                    </Badge>
                    <time className="text-muted-foreground/60 text-xs font-medium uppercase tracking-wider">
                      {formatDate(post.date, siteMetadata.locale)}
                    </time>
                  </div>
                  <CardTitle className="scroll-m-20 text-xl font-bold tracking-tight">
                    <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                      {post.title}
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-muted-foreground line-clamp-3 leading-relaxed">
                    {post.summary}
                  </p>
                </CardContent>
                <CardFooter className="pt-0">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group/link text-primary inline-flex items-center gap-1 text-sm font-bold"
                  >
                    Read Story
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Latest Section (Minimal List) */}
      <section className="space-y-12">
        <div className="flex items-end justify-between border-b pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Zap className="h-5 w-5" />
              <span className="text-xs font-bold tracking-widest uppercase">Latest</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight">Recent Writings</h2>
          </div>
          <Link href="/blog" className="text-primary text-sm font-bold hover:underline">
            View Archive &rarr;
          </Link>
        </div>

        <div className="flex flex-col gap-10">
          {latestPosts.map((post) => (
            <article key={post.slug} className="group relative flex flex-col gap-3 md:flex-row md:items-baseline md:gap-8">
              <div className="shrink-0 text-sm font-medium whitespace-nowrap text-muted-foreground/50 tabular-nums">
                {formatDate(post.date, siteMetadata.locale)}
              </div>
              <div className="group space-y-2">
                <div className="flex items-center gap-3">
                  <h3 className="text-2xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
                    <Link href={`/blog/${post.slug}`}>
                      <span className="absolute inset-0 md:hidden" />
                      {post.title}
                    </Link>
                  </h3>
                  {post.tags && (
                    <span className="bg-muted text-muted-foreground hidden rounded-full px-2.5 py-0.5 text-xs font-medium md:inline-block">
                      {post.tags[0]}
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground max-w-3xl leading-relaxed">
                  {post.summary}
                </p>
                <div className="pt-1 md:hidden">
                  <span className="text-primary text-sm font-bold">Read more &rarr;</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Collections (Grid) */}
      <section className="space-y-10">
        <div className="flex items-center gap-2">
          <Layers className="text-muted-foreground h-6 w-6" />
          <h2 className="text-2xl font-bold tracking-tight">Browse Collections</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {[
            {
              title: "Series",
              desc: "Deep dives into specific topics",
              icon: Layers,
              href: "/series",
              color: "text-blue-500"
            },
            {
              title: "Categories",
              desc: "Explore by topic",
              icon: FolderOpen,
              href: "/tags",
              color: "text-green-500"
            },
            {
              title: "About",
              desc: "More about the author",
              icon: Sparkles,
              href: "/about",
              color: "text-purple-500"
            }
          ].map((item) => (
            <Link href={item.href} key={item.title} className="group block h-full">
              <div className="bg-muted/30 hover:bg-surface hover:ring-accent/50 relative h-full overflow-hidden rounded-2xl border border-transparent p-6 transition-all hover:scale-[1.02] hover:shadow-lg hover:ring-1 dark:bg-white/5">
                <div className={`mb-4 inline-flex rounded-lg bg-white p-3 shadow-sm dark:bg-white/10 ${item.color}`}>
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-bold">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
