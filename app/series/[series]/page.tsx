import { slug } from 'github-slugger'
import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer'
import { allBlogs } from 'contentlayer/generated'
import { genPageMetadata } from 'app/seo'
import CardLayout from '@/layouts/CardLayout'

export async function generateMetadata(props: { params: Promise<{ series: string }> }) {
  const params = await props.params
  const series = decodeURI(params.series)
  return genPageMetadata({
    title: series,
    description: `${series} series`,
    alternates: {
      canonical: './',
      types: {
        'application/rss+xml': `/${params.series}/feed.xml`,
      },
    },
  })
}

export const generateStaticParams = async () => {
  const seriesMapping = {} as Record<string, number>
  allBlogs.forEach((post) => {
    if (post.series) {
      seriesMapping[slug(post.series)] = 1
    }
  })
  return Object.keys(seriesMapping).map((series) => ({ series }))
}

export default async function TagPage(props: { params: Promise<{ series: string }> }) {
  const params = await props.params
  const seriesSlug = decodeURI(params.series)

  // Find the original series name from the slug if possible, or just use the slug for matching or loose match
  // Since we slugify for URL, we should slugify posts' series to compare
  const posts = allCoreContent(
    sortPosts(allBlogs.filter((post) => post.series && slug(post.series) === seriesSlug))
  )

  // Attempt to recover display title
  const title = posts.length > 0 ? posts[0].series : seriesSlug

  return <CardLayout posts={posts} title={`Series: ${title}`} />
}
