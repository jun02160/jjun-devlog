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
    <aside className="sticky top-24 hidden h-fit w-[240px] shrink-0 lg:block">
      <div className="space-y-6">
        <ProfileCard />

        {/* Search Input */}
        <div className="px-2">
          <button
            onClick={onSearchOpen}
            className="bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground ring-border/50 hover:ring-primary/30 group flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm ring-1 transition-all duration-200"
          >
            <Search className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
            <span className="flex-1 text-left">Search posts...</span>
            <kbd className="bg-background/80 pointer-events-none inline-flex h-5 items-center gap-0.5 rounded-md border px-1.5 font-mono text-[10px] font-medium opacity-70 shadow-sm select-none">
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
