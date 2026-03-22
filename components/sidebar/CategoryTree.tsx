'use client'

import { useState, useMemo } from 'react'
import { ChevronRight } from 'lucide-react'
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

// 노드의 전체 카운트 (자식이 있으면 자식 합산, 리프면 자신 카운트)
function getNodeTotalCount(node: CategoryNode): number {
  if (node.children.length === 0) return node.count
  return node.children.reduce((acc, child) => acc + getNodeTotalCount(child), 0)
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
          'group flex w-full items-center gap-1 rounded-lg py-1.5 text-sm transition-all duration-200',
          isSelected ? 'text-primary font-medium' : 'text-muted-foreground hover:text-foreground',
          depth === 0 && 'pl-1',
          depth === 1 && 'pl-5',
          depth >= 2 && 'pl-9'
        )}
      >
        {/* Expand/Collapse indicator for items with children */}
        {hasChildren ? (
          <span
            className={cn(
              'flex h-4 w-4 shrink-0 items-center justify-center transition-transform duration-200',
              isOpen && 'rotate-90'
            )}
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </span>
        ) : (
          <span className="w-4" />
        )}

        {/* Category name and count - inline style */}
        <span className="truncate">{node.name}</span>
        <span
          className={cn(
            'text-xs tabular-nums transition-colors duration-200',
            isSelected ? 'text-primary/70' : 'text-muted-foreground/60'
          )}
        >
          {totalCount}
        </span>
      </button>

      {hasChildren && isOpen && (
        <div className="mt-0.5">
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
    <div className="space-y-0.5 px-1">
      {/* All Posts */}
      <button
        onClick={() => onSelectCategory(null)}
        className={cn(
          'flex w-full items-center gap-2 rounded-lg py-1.5 pl-1 text-sm transition-all duration-200',
          selectedCategory === null
            ? 'text-primary font-medium'
            : 'text-muted-foreground hover:text-foreground'
        )}
      >
        <span>All</span>
        <span
          className={cn(
            'text-xs tabular-nums transition-colors duration-200',
            selectedCategory === null ? 'text-primary/70' : 'text-muted-foreground/60'
          )}
        >
          {totalCount}
        </span>
      </button>

      {/* Category Tree */}
      {tree.map((node) => (
        <CategoryItem
          key={node.name}
          node={node}
          selectedCategory={selectedCategory}
          onSelectCategory={onSelectCategory}
        />
      ))}
    </div>
  )
}
