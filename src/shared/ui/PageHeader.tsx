export interface PageHeaderProps {
  title: string
  subtitle?: string
}

// shadcn/ui has no typography components, so the title is styled here and not in the features.
export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <header className="grid gap-1">
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      {subtitle && <p className="text-muted-foreground">{subtitle}</p>}
    </header>
  )
}
