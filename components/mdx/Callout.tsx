import { AlertCircle, AlertTriangle, CheckCircle2, Info, LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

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
        'my-4 flex gap-3 rounded-xl border p-3 sm:my-6 sm:gap-4 sm:p-4',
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
      <div className="min-w-0 flex-1 pt-0.5">
        {title && (
          <h5 className={cn('mb-1 text-sm font-semibold sm:text-base', titleClassName)}>{title}</h5>
        )}
        <div className="text-foreground/80 text-xs leading-relaxed sm:text-sm [&_code]:rounded [&_code]:bg-black/5 [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-[0.9em] [&_code]:dark:bg-white/10 [&_p]:mb-2 [&_p]:last:mb-0">
          {children}
        </div>
      </div>
    </div>
  )
}
