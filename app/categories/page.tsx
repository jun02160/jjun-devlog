import Link from '@/components/Link'
import { slug } from 'github-slugger'
import tagData from 'app/tag-data.json'
import { genPageMetadata } from 'app/seo'
import { Card } from '@/components/ui/card'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import tagGroups from '@/data/tag-groups'

export const metadata = genPageMetadata({
  title: 'Categories',
  description: 'Posts organized by category',
})

export default async function Page() {
  const tagCounts = tagData as Record<string, number>
  const tagKeys = Object.keys(tagCounts)

  const definedGroups = Object.keys(tagGroups)
  const mappedTags = new Set(Object.values(tagGroups).flat())
  const unmappedTags = tagKeys.filter((t) => !mappedTags.has(t))

  const allGroups = [...definedGroups]
  if (unmappedTags.length > 0) {
    allGroups.push('Other')
    // @ts-ignore
    tagGroups['Other'] = unmappedTags
  }

  return (
    <>
      <div className="flex flex-col items-start justify-start divide-y divide-gray-200 md:mt-24 md:flex-row md:items-start md:justify-center md:space-x-6 md:divide-y-0 dark:divide-gray-700">
        <div className="space-x-2 pt-6 pb-8 md:space-y-5">
          <h1 className="text-3xl leading-9 font-extrabold tracking-tight text-gray-900 sm:text-4xl sm:leading-10 md:border-r-2 md:px-6 md:text-6xl md:leading-14 dark:text-gray-100">
            Categories
          </h1>
        </div>

        <div className="flex w-full max-w-3xl flex-col gap-6 p-4">
          <div className="text-muted-foreground mb-4 text-center">
            Browse posts organized by categories
          </div>

          {allGroups.map((group) => {
            // @ts-ignore
            const tagsInGroup = tagGroups[group] || []
            const validTags = tagsInGroup.filter((t) => tagCounts[t] !== undefined)

            if (validTags.length === 0) return null

            const groupTotal = validTags.reduce((acc, t) => acc + tagCounts[t], 0)

            return (
              <Card key={group} className="overflow-hidden">
                <Accordion type="single" collapsible defaultValue={group} className="w-full">
                  <AccordionItem value={group} className="border-none">
                    <AccordionTrigger className="hover:bg-muted/50 px-6 py-4 transition-colors hover:no-underline">
                      <span className="flex items-center gap-2 text-lg font-bold">
                        {group}{' '}
                        <span className="text-muted-foreground text-sm font-normal">
                          ({groupTotal})
                        </span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="p-0">
                      <div className="bg-muted/10">
                        <ul className="divide-border/50 divide-y">
                          {validTags.map((t) => (
                            <li
                              key={t}
                              className="group/item hover:bg-muted/50 flex items-center justify-between px-6 py-3 transition-colors"
                            >
                              <Link
                                href={`/categories/${slug(t)}`}
                                className="flex flex-1 items-center justify-between"
                              >
                                <span className="text-foreground/90 group-hover/item:text-primary font-medium transition-colors">
                                  {t}
                                </span>
                                <span className="text-muted-foreground bg-muted rounded-full px-2 py-1 text-xs">
                                  {tagCounts[t]}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </Card>
            )
          })}
        </div>
      </div>
    </>
  )
}
