'use client'

import { Menu, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'
import ProfileCard from './ProfileCard'
import CategoryTree from './CategoryTree'

type MobileSidebarProps = {
  categoryData: Record<string, number>
  selectedCategory: string | null
  onSelectCategory: (category: string | null) => void
  onSearchOpen?: () => void
}

export default function MobileSidebar({
  categoryData,
  selectedCategory,
  onSelectCategory,
  onSearchOpen,
}: MobileSidebarProps) {
  return (
    <div className="flex items-center gap-2 lg:hidden">
      {/* Search Button */}
      <Button variant="ghost" size="icon" onClick={onSearchOpen}>
        <Search className="h-5 w-5" />
        <span className="sr-only">Search</span>
      </Button>

      {/* Menu Sheet */}
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Open menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-[300px] overflow-y-auto">
          <SheetHeader>
            <SheetTitle className="sr-only">Navigation</SheetTitle>
          </SheetHeader>
          <div className="mt-6 space-y-6">
            {/* Profile */}
            <ProfileCard />

            <Separator />

            {/* Categories */}
            <CategoryTree
              categoryData={categoryData}
              selectedCategory={selectedCategory}
              onSelectCategory={onSelectCategory}
            />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
