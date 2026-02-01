import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertCircle, AlertTriangle, CheckCircle, Info } from 'lucide-react'

interface CalloutProps {
  type?: 'default' | 'info' | 'warning' | 'error' | 'success'
  title?: string
  children?: React.ReactNode
}

export function Callout({ type = 'default', title, children }: CalloutProps) {
  let Icon = Info
  let variant: 'default' | 'destructive' = 'default'
  let className = 'border-l-4'

  switch (type) {
    case 'info':
      Icon = Info
      className = 'border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-950/20'
      break
    case 'warning':
      Icon = AlertTriangle
      className = 'border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-950/20'
      break
    case 'error':
      Icon = AlertCircle
      className = 'border-l-4 border-red-500 bg-red-50 dark:bg-red-950/20'
      variant = 'destructive'
      break
    case 'success':
      Icon = CheckCircle
      className = 'border-l-4 border-green-500 bg-green-50 dark:bg-green-950/20'
      break
    default:
      Icon = Info
      className = 'border-l-4 border-gray-400 bg-gray-50 dark:bg-gray-800'
      break
  }

  return (
    <Alert variant={variant} className={className}>
      <Icon className="h-4 w-4" />
      {title && <AlertTitle>{title}</AlertTitle>}
      <AlertDescription>{children}</AlertDescription>
    </Alert>
  )
}
