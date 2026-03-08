import { ReactNode } from 'react'

interface ResumeSectionProps {
  title: string
  compact?: boolean
  children: ReactNode
}

export function ResumeSection({ title, compact = false, children }: ResumeSectionProps) {
  return (
    <div className="mb-10 last:mb-0">
      <h2 className="mb-6 border-b pb-2 text-2xl font-bold">{title}</h2>
      <div className={`not-prose ${compact ? 'space-y-2' : 'space-y-6'}`}>{children}</div>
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
        <h3 className="text-foreground text-xl font-bold">
          {companyUrl ? (
            <a
              href={companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-2 hover:underline"
            >
              {company}
            </a>
          ) : (
            company
          )}
        </h3>
        <span className="text-muted-foreground shrink-0 text-sm font-medium tabular-nums">
          {date}
        </span>
      </div>
      <div className="text-muted-foreground mb-2 text-base font-semibold">{title}</div>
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
    <div className="border-border/50 flex min-h-[5rem] flex-col justify-center rounded-lg border p-4">
      <div className="mb-1 flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="text-foreground text-lg font-bold">{school}</h3>
        <span className="text-muted-foreground shrink-0 text-sm tabular-nums">{date}</span>
      </div>
      <p className="text-muted-foreground text-sm">{degree}</p>
      {gpa && <p className="text-muted-foreground mt-1 text-xs">{gpa}</p>}
    </div>
  )
}

export function ActivityItem({
  date,
  title,
  role,
  url,
  description,
}: {
  date: string
  title: string
  role?: string
  url?: string
  description?: string
}) {
  return (
    <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 sm:grid-cols-[150px_1fr]">
      <span className="text-muted-foreground col-start-2 row-start-1 shrink-0 text-xs tabular-nums sm:col-start-1 sm:text-right">
        {date}
      </span>
      <div className="col-start-1 row-start-1 sm:col-start-2">
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground text-sm font-semibold underline-offset-2 hover:underline"
          >
            {title}
          </a>
        ) : (
          <span className="text-foreground text-sm font-semibold">{title}</span>
        )}
        {role && <span className="text-muted-foreground text-sm"> · {role}</span>}
        {description && (
          <p className="text-muted-foreground mt-0.5 text-xs leading-relaxed">{description}</p>
        )}
      </div>
    </div>
  )
}
