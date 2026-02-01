import { sortPosts, allCoreContent } from 'pliny/utils/contentlayer'
import { allBlogs } from 'contentlayer/generated'
import Main from './Main'
import categoryData from './category-data.json'
import tagData from './tag-data.json'

export default async function Page() {
  const sortedPosts = sortPosts(allBlogs)
  const posts = allCoreContent(sortedPosts)
  const featuredPosts = posts.filter((post) => post.featured)
  const tagCount = Object.keys(tagData).length

  return (
    <Main
      posts={posts}
      featuredPosts={featuredPosts}
      categoryData={categoryData}
      tagCount={tagCount}
    />
  )
}
