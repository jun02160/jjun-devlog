interface StepProps {
  number: number | string
  title: string
  children: React.ReactNode
}

export function Step({ number, title, children }: StepProps) {
  return (
    <div className="my-6 flex gap-4">
      <div className="flex-none">
        <div className="bg-primary text-primary-foreground flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold">
          {number}
        </div>
      </div>
      <div className="flex-1">
        <h3 className="mt-0.5 mb-2 text-lg font-semibold">{title}</h3>
        <div className="text-muted-foreground">{children}</div>
      </div>
    </div>
  )
}
