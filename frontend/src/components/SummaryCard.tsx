import type { SummaryMetric } from '../types/dashboard'
import { Icon } from './Icon'

const theme = { teal: 'bg-teal/10 text-teal', blue: 'bg-blue-100 text-blue-700', amber: 'bg-amber-100 text-amber-700', violet: 'bg-violet-100 text-violet-700' }
const icon = { teal: 'trend', blue: 'games', amber: 'streak', violet: 'calendar' } as const

export function SummaryCard({ metric }: { metric: SummaryMetric }) {
  return <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-start justify-between gap-3"><p className="text-sm font-semibold text-slate-600">{metric.label}</p><span className={`rounded-lg p-2 ${theme[metric.tone]}`}><Icon name={icon[metric.tone]} className="h-5 w-5" /></span></div><p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">{metric.value}</p><p className="mt-2 text-sm text-slate-600">{metric.detail}</p></article>
}
