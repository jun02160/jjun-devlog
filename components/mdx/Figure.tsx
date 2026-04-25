import Image from 'next/image'
import { cn } from '@/lib/utils'

interface FigureProps {
  src: string
  alt: string
  caption?: string
  width?: number
  height?: number
  className?: string
  frame?: 'default' | 'tight' | 'none'
}

export function Figure({
  src,
  alt,
  caption,
  width = 800,
  height = 400,
  className,
  frame = 'default',
}: FigureProps) {
  return (
    <figure className={cn('my-8', className)}>
      <div
        className={cn(
          'overflow-hidden rounded-lg',
          frame === 'default' && 'bg-muted border',
          frame === 'tight' && 'border',
          frame === 'none' && 'border-0'
        )}
      >
        <Image src={src} alt={alt} width={width} height={height} className="block h-auto w-full" />
      </div>
      {caption && (
        <figcaption className="text-muted-foreground mt-2 text-center text-sm">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
