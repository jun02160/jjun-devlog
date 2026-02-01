import { ReactNode } from 'react'

interface ResumeSectionProps {
  title: string
  children: ReactNode
}

export function ResumeSection({ title, children }: ResumeSectionProps) {
  return (
    <div className="mb-10 last:mb-0">
      <h2 className="mb-6 border-b pb-2 text-2xl font-bold">{title}</h2>
      <div className="space-y-6">{children}</div>
    </div>
  )
}

interface ExperienceItemProps {
  date: string
  title: string
  company: string
  companyUrl?: string
  description?: ReactNode
}

export function ExperienceItem({
  date,
  title,
  company,
  companyUrl,
  description,
}: ExperienceItemProps) {
  return (
    <div className="border-border relative border-l-2 pb-2 pl-6 last:pb-0">
      <div className="bg-primary ring-background absolute top-2 -left-[5px] h-2.5 w-2.5 rounded-full ring-4" />
      <div className="mb-1 flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="text-foreground text-xl font-bold">{company}</h3>
        <span className="text-muted-foreground shrink-0 text-sm font-medium tabular-nums">
          {date}
        </span>
      </div>
      <div className="text-primary mb-2 text-lg font-semibold">{title}</div>
      {description && <div className="text-muted-foreground leading-relaxed">{description}</div>}
    </div>
  )
}

interface EducationItemProps {
  date: string
  school: string
  degree: string
  gpa?: string
}

export function EducationItem({ date, school, degree, gpa }: EducationItemProps) {
  return (
    <div className="bg-muted/30 border-border/50 flex flex-col gap-2 rounded-lg border p-4 sm:flex-row sm:justify-between">
      <div>
        <h3 className="text-lg font-bold">{school}</h3>
        <p className="text-muted-foreground">{degree}</p>
        {gpa && <p className="text-muted-foreground mt-1 text-sm">{gpa}</p>}
      </div>
      <div className="text-muted-foreground shrink-0 text-sm font-medium tabular-nums">{date}</div>
    </div>
  )
}

export function ActivityItem({
  date,
  title,
  role,
  description,
}: {
  date: string
  title: string
  role?: string
  description?: string
}) {
  return (
    <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 sm:grid-cols-[150px_1fr]">
      <span className="text-muted-foreground col-start-2 row-start-1 text-sm font-medium tabular-nums sm:col-start-1 sm:text-right">
        {date}
      </span>
      <div className="col-start-1 row-start-1 sm:col-start-2">
        <h4 className="text-foreground text-lg font-bold">{title}</h4>
        {role && <div className="text-primary mb-1 text-sm font-medium">{role}</div>}
        {description && (
          <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
        )}
      </div>
    </div>
  )
}
