'use client'

import { useState, useMemo } from 'react'
import { ChevronRight, ChevronDown, FolderOpen, Folder } from 'lucide-react'
import { cn } from '@/lib/utils'

type CategoryNode = {
  name: string
  count: number
  children: CategoryNode[]
}

type CategoryTreeProps = {
  categoryData: Record<string, number>
  selectedCategory: string | null
  onSelectCategory: (category: string | null) => void
}

// "TIL > Backend" 형태의 카테고리를 트리 구조로 변환
function buildTree(categoryData: Record<string, number>): CategoryNode[] {
  const nodeMap: Record<string, CategoryNode> = {}

  // 모든 노드를 먼저 생성
  Object.entries(categoryData).forEach(([path, count]) => {
    const parts = path.split(' > ').map((p) => p.trim())
    let currentPath = ''

    parts.forEach((part, index) => {
      const parentPath = currentPath
      currentPath = currentPath ? `${currentPath} > ${part}` : part

      if (!nodeMap[currentPath]) {
        nodeMap[currentPath] = {
          name: part,
          count: 0,
          children: [],
        }
      }

      // 마지막 레벨이면 카운트 설정
      if (index === parts.length - 1) {
        nodeMap[currentPath].count = count
      }

      // 부모-자식 관계 설정
      if (parentPath && nodeMap[parentPath]) {
        const parent = nodeMap[parentPath]
        if (!parent.children.find((c) => c.name === part)) {
          parent.children.push(nodeMap[currentPath])
        }
      }
    })
  })

  // 루트 노드들만 반환 (부모가 없는 노드)
  const allPaths = Object.keys(nodeMap)
  const rootPaths = allPaths.filter((path) => !path.includes(' > '))
  return rootPaths.map((path) => nodeMap[path])
}

// 전체 게시물 수 계산
function getTotalCount(nodes: CategoryNode[]): number {
  return nodes.reduce((acc, node) => {
    return acc + node.count + getTotalCount(node.children)
  }, 0)
}

// 노드의 전체 카운트 (자신 + 자식들)
function getNodeTotalCount(node: CategoryNode): number {
  return node.count + node.children.reduce((acc, child) => acc + getNodeTotalCount(child), 0)
}

function CategoryItem({
  node,
  depth = 0,
  selectedCategory,
  onSelectCategory,
  parentPath = '',
}: {
  node: CategoryNode
  depth?: number
  selectedCategory: string | null
  onSelectCategory: (category: string | null) => void
  parentPath?: string
}) {
  const [isOpen, setIsOpen] = useState(depth < 1) // 첫 번째 레벨은 기본 펼침
  const hasChildren = node.children.length > 0
  const fullPath = parentPath ? `${parentPath} > ${node.name}` : node.name
  const totalCount = getNodeTotalCount(node)
  const isSelected = selectedCategory === fullPath

  return (
    <div>
      <button
        onClick={() => {
          if (hasChildren) {
            setIsOpen(!isOpen)
          }
          onSelectCategory(isSelected ? null : fullPath)
        }}
        className={cn(
          'hover:bg-muted flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors',
          isSelected && 'bg-primary/10 text-primary font-medium',
          depth > 0 && 'ml-4'
        )}
      >
        {hasChildren ? (
          isOpen ? (
            <ChevronDown className="text-muted-foreground h-4 w-4 shrink-0" />
          ) : (
            <ChevronRight className="text-muted-foreground h-4 w-4 shrink-0" />
          )
        ) : (
          <span className="w-4" />
        )}
        {hasChildren ? (
          isOpen ? (
            <FolderOpen className="text-muted-foreground h-4 w-4 shrink-0" />
          ) : (
            <Folder className="text-muted-foreground h-4 w-4 shrink-0" />
          )
        ) : (
          <span className="bg-muted-foreground/50 h-1.5 w-1.5 rounded-full" />
        )}
        <span className="flex-1 truncate text-left">{node.name}</span>
        <span className="text-muted-foreground text-xs">({totalCount})</span>
      </button>

      {hasChildren && isOpen && (
        <div className="mt-1">
          {node.children.map((child) => (
            <CategoryItem
              key={child.name}
              node={child}
              depth={depth + 1}
              selectedCategory={selectedCategory}
              onSelectCategory={onSelectCategory}
              parentPath={fullPath}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default function CategoryTree({
  categoryData,
  selectedCategory,
  onSelectCategory,
}: CategoryTreeProps) {
  const tree = useMemo(() => buildTree(categoryData), [categoryData])
  const totalCount = useMemo(() => getTotalCount(tree), [tree])

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between px-2">
        <h3 className="text-muted-foreground text-sm font-semibold">Categories</h3>
      </div>

      {/* All Posts */}
      <button
        onClick={() => onSelectCategory(null)}
        className={cn(
          'hover:bg-muted flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium transition-colors',
          selectedCategory === null && 'bg-primary/10 text-primary'
        )}
      >
        <FolderOpen className="h-4 w-4 shrink-0" />
        <span className="flex-1 text-left">All Posts</span>
        <span className="text-muted-foreground text-xs">({totalCount})</span>
      </button>

      {/* Category Tree */}
      <div className="space-y-1">
        {tree.map((node) => (
          <CategoryItem
            key={node.name}
            node={node}
            selectedCategory={selectedCategory}
            onSelectCategory={onSelectCategory}
          />
        ))}
      </div>
    </div>
  )
}
