'use client'

import { Tag, Hash, CalendarClock } from 'lucide-react'

type StatsProps = {
  postCount: number
  tagCount: number
  lastUpdated: string
}

const StatItem = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-3">
    <div className="bg-muted flex h-8 w-8 items-center justify-center rounded-full">
      <Icon className="text-muted-foreground h-4 w-4" />
    </div>
    <div>
      <p className="text-muted-foreground text-xs">{label}</p>
      <p className="font-semibold">{value}</p>
    </div>
  </div>
)

export default function Stats({ postCount, tagCount, lastUpdated }: StatsProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-muted-foreground px-2 text-sm font-semibold">Stats</h3>
      <div className="space-y-3 px-2">
        <StatItem icon={Tag} label="Posts" value={postCount} />
        <StatItem icon={Hash} label="Tags" value={tagCount} />
        <StatItem icon={CalendarClock} label="Updated" value={lastUpdated} />
      </div>
    </div>
  )
}
