'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { DialogProps } from '@radix-ui/react-dialog'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command'
import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer'
import { allBlogs } from 'contentlayer/generated'
import { formatDate } from 'pliny/utils/formatDate'
import siteMetadata from '@/data/siteMetadata'
import { Moon, Sun, Monitor } from 'lucide-react'
import { useTheme } from 'next-themes'

interface CommandMenuProps extends DialogProps {
  open: boolean
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}

export function CommandMenu({ open, setOpen }: CommandMenuProps) {
  const router = useRouter()
  const { setTheme } = useTheme()
  const posts = allCoreContent(sortPosts(allBlogs))

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [setOpen])

  const runCommand = React.useCallback(
    (command: () => unknown) => {
      setOpen(false)
      command()
    },
    [setOpen]
  )

  return (
    <>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="글 제목, 태그로 검색..." />
        <CommandList>
          <CommandEmpty>검색 결과가 없습니다.</CommandEmpty>
          <CommandGroup heading="Content">
            {posts.map((post) => {
              const d = new Date(post.date)
              const dateStr = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
              const tags = post.tags?.slice(0, 3) ?? []
              return (
                <CommandItem
                  key={post.slug}
                  value={`${post.title} ${post.tags?.join(' ')}`}
                  onSelect={() => {
                    runCommand(() => router.push(`/${post.path}`))
                  }}
                  className="flex flex-col items-start gap-0.5 py-2.5"
                >
                  <span className="w-full truncate text-sm font-medium">{post.title}</span>
                  <div className="text-muted-foreground flex w-full items-center gap-2 text-xs">
                    <span>{dateStr}</span>
                    {tags.length > 0 && <span className="text-muted-foreground/40">·</span>}
                    {tags.map((tag) => (
                      <span key={tag} className="text-muted-foreground/70">
                        {tag}
                      </span>
                    ))}
                  </div>
                </CommandItem>
              )
            })}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Theme">
            <CommandItem onSelect={() => runCommand(() => setTheme('light'))}>
              <Sun className="mr-2 h-4 w-4" />
              Light
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => setTheme('dark'))}>
              <Moon className="mr-2 h-4 w-4" />
              Dark
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => setTheme('system'))}>
              <Monitor className="mr-2 h-4 w-4" />
              System
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}
