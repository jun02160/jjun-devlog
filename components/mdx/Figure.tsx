import Image from 'next/image'
import { cn } from '@/lib/utils'

interface FigureProps {
  src: string
  alt: string
  caption?: string
  width?: number
  height?: number
  className?: string
}

export function Figure({ src, alt, caption, width = 800, height = 400, className }: FigureProps) {
  return (
    <figure className={cn('my-8', className)}>
      <div className="bg-muted overflow-hidden rounded-lg border">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="h-auto w-full object-cover"
        />
      </div>
      {caption && (
        <figcaption className="text-muted-foreground mt-2 text-center text-sm">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
