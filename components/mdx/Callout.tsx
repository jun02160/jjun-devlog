import React from 'react'
import { AlertCircle, AlertTriangle, CheckCircle2, Info, LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

// Convert backtick-wrapped text to <code> elements
function processInlineCode(children: React.ReactNode): React.ReactNode {
  if (typeof children === 'string') {
    const parts = children.split(/(`[^`]+`)/)
    if (parts.length === 1) return children

    return parts.map((part, i) => {
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code key={i} className="rounded bg-black/5 px-1 py-0.5 text-[0.9em] dark:bg-white/10">
            {part.slice(1, -1)}
          </code>
        )
      }
      return part
    })
  }

  if (React.isValidElement<{ children?: React.ReactNode }>(children) && children.props?.children) {
    return React.cloneElement(children, {
      ...children.props,
      children: processInlineCode(children.props.children),
    })
  }

  if (Array.isArray(children)) {
    return children.map((child, i) => (
      <React.Fragment key={i}>{processInlineCode(child)}</React.Fragment>
    ))
  }

  return children
}

interface CalloutProps {
  type?: 'default' | 'info' | 'warning' | 'error' | 'success'
  title?: string
  children?: React.ReactNode
}

type CalloutConfig = {
  Icon: LucideIcon
  containerClassName: string
  iconContainerClassName: string
  iconClassName: string
  titleClassName: string
}

const calloutConfig: Record<string, CalloutConfig> = {
  info: {
    Icon: Info,
    containerClassName:
      'border-blue-200 bg-gradient-to-r from-blue-50 to-blue-50/50 dark:border-blue-800/50 dark:from-blue-950/40 dark:to-blue-950/20',
    iconContainerClassName: 'bg-blue-100 dark:bg-blue-900/50',
    iconClassName: 'text-blue-600 dark:text-blue-400',
    titleClassName: 'text-blue-900 dark:text-blue-100',
  },
  warning: {
    Icon: AlertTriangle,
    containerClassName:
      'border-amber-200 bg-gradient-to-r from-amber-50 to-amber-50/50 dark:border-amber-800/50 dark:from-amber-950/40 dark:to-amber-950/20',
    iconContainerClassName: 'bg-amber-100 dark:bg-amber-900/50',
    iconClassName: 'text-amber-600 dark:text-amber-400',
    titleClassName: 'text-amber-900 dark:text-amber-100',
  },
  error: {
    Icon: AlertCircle,
    containerClassName:
      'border-red-200 bg-gradient-to-r from-red-50 to-red-50/50 dark:border-red-800/50 dark:from-red-950/40 dark:to-red-950/20',
    iconContainerClassName: 'bg-red-100 dark:bg-red-900/50',
    iconClassName: 'text-red-600 dark:text-red-400',
    titleClassName: 'text-red-900 dark:text-red-100',
  },
  success: {
    Icon: CheckCircle2,
    containerClassName:
      'border-emerald-200 bg-gradient-to-r from-emerald-50 to-emerald-50/50 dark:border-emerald-800/50 dark:from-emerald-950/40 dark:to-emerald-950/20',
    iconContainerClassName: 'bg-emerald-100 dark:bg-emerald-900/50',
    iconClassName: 'text-emerald-600 dark:text-emerald-400',
    titleClassName: 'text-emerald-900 dark:text-emerald-100',
  },
  default: {
    Icon: Info,
    containerClassName:
      'border-gray-200 bg-gradient-to-r from-gray-50 to-gray-50/50 dark:border-gray-700 dark:from-gray-800/40 dark:to-gray-800/20',
    iconContainerClassName: 'bg-gray-100 dark:bg-gray-700/50',
    iconClassName: 'text-gray-600 dark:text-gray-400',
    titleClassName: 'text-gray-900 dark:text-gray-100',
  },
}

export function Callout({ type = 'default', title, children }: CalloutProps) {
  const config = calloutConfig[type] || calloutConfig.default
  const { Icon, containerClassName, iconContainerClassName, iconClassName, titleClassName } = config

  return (
    <div
      className={cn(
        'my-4 flex gap-3 rounded-xl border p-4 sm:my-6 sm:gap-4 sm:p-5',
        title ? 'items-start' : 'items-center',
        containerClassName
      )}
      role="alert"
    >
      {/* Icon container */}
      <div
        className={cn(
          'flex h-6 w-6 shrink-0 items-center justify-center rounded-full sm:h-7 sm:w-7',
          iconContainerClassName
        )}
      >
        <Icon className={cn('h-3.5 w-3.5 sm:h-4 sm:w-4', iconClassName)} />
      </div>

      {/* Content */}
      <div className={cn('min-w-0 flex-1', title && 'pt-0.5')}>
        {title && (
          <h5 className={cn('mb-1.5 text-sm font-semibold sm:text-base', titleClassName)}>
            {title}
          </h5>
        )}
        <div className="text-foreground/80 text-xs leading-relaxed sm:text-sm [&_code]:rounded [&_code]:bg-black/5 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-[0.9em] [&_code]:dark:bg-white/10 [&_p]:mb-2 [&_p]:last:mb-0 [&_pre]:my-3 [&_pre]:rounded-lg">
          {processInlineCode(children)}
        </div>
      </div>
    </div>
  )
}
