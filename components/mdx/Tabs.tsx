'use client'

import { Tabs as TabsPrimitive, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'

interface TabItem {
  value: string
  label: string
  content: React.ReactNode
}

interface TabsProps {
  defaultValue?: string
  items: TabItem[]
  className?: string
}

export function Tabs({ defaultValue, items, className }: TabsProps) {
  const firstValue = items[0]?.value
  const tabCount = items.length

  return (
    <TabsPrimitive
      defaultValue={defaultValue || firstValue}
      className={cn('my-4 w-full sm:my-6', className)}
    >
      <TabsList
        className={cn(
          'bg-muted/50 h-auto w-full gap-1 p-1',
          // Dynamic grid columns based on tab count, max 4
          tabCount === 2 && 'grid grid-cols-2',
          tabCount === 3 && 'grid grid-cols-3',
          tabCount >= 4 && 'grid grid-cols-2 sm:grid-cols-4',
          'lg:inline-flex lg:w-auto'
        )}
      >
        {items.map((item) => (
          <TabsTrigger
            key={item.value}
            value={item.value}
            className="data-[state=active]:bg-background text-xs data-[state=active]:shadow-sm sm:text-sm"
          >
            {item.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {items.map((item) => (
        <TabsContent
          key={item.value}
          value={item.value}
          className="border-border bg-card/30 mt-2 rounded-lg border p-3 text-sm sm:p-4"
        >
          {item.content}
        </TabsContent>
      ))}
    </TabsPrimitive>
  )
}
