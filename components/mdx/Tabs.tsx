'use client'

import { Tabs as TabsPrimitive, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface TabItem {
  value: string
  label: string
  content: React.ReactNode
}

interface TabsProps {
  defaultValue?: string
  items: TabItem[]
}

export function Tabs({ defaultValue, items }: TabsProps) {
  const firstValue = items[0]?.value
  return (
    <TabsPrimitive defaultValue={defaultValue || firstValue} className="my-6 w-full">
      <TabsList className="grid w-full grid-cols-2 lg:inline-flex lg:w-auto">
        {items.map((item) => (
          <TabsTrigger key={item.value} value={item.value}>
            {item.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {items.map((item) => (
        <TabsContent key={item.value} value={item.value} className="mt-2 rounded-md border p-4">
          {item.content}
        </TabsContent>
      ))}
    </TabsPrimitive>
  )
}
