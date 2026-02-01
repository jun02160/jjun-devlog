'use client'

import { Search } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import ProfileCard from './ProfileCard'
import CategoryTree from './CategoryTree'
import Stats from './Stats'
import { formatDate } from 'pliny/utils/formatDate'
import siteMetadata from '@/data/siteMetadata'

type SidebarProps = {
  postCount: number
  tagCount: number
  lastUpdated: string
  categoryData: Record<string, number>
  selectedCategory: string | null
  onSelectCategory: (category: string | null) => void
  onSearchOpen?: () => void
}

export default function Sidebar({
  postCount,
  tagCount,
  lastUpdated,
  categoryData,
  selectedCategory,
  onSelectCategory,
  onSearchOpen,
}: SidebarProps) {
  return (
    <aside className="sticky top-24 hidden h-fit w-[280px] shrink-0 lg:block">
      <div className="space-y-6">
        <ProfileCard />

        {/* Search Input */}
        <div className="px-2">
          <button
            onClick={onSearchOpen}
            className="border-input ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring text-muted-foreground hover:bg-accent hover:text-accent-foreground flex w-full items-center gap-2 rounded-md border bg-transparent px-3 py-2 text-left text-sm transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <Search className="h-4 w-4" />
            <span>Search posts...</span>
            <kbd className="bg-muted pointer-events-none ml-auto inline-flex h-5 items-center gap-1 rounded border px-1.5 font-mono text-[10px] font-medium select-none">
              <span className="text-xs">⌘</span>K
            </kbd>
          </button>
        </div>

        <Separator />

        <CategoryTree
          categoryData={categoryData}
          selectedCategory={selectedCategory}
          onSelectCategory={onSelectCategory}
        />

        <Separator />

        <Stats
          postCount={postCount}
          tagCount={tagCount}
          lastUpdated={formatDate(lastUpdated, siteMetadata.locale)}
        />
      </div>
    </aside>
  )
}
