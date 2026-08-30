import { alerts } from '../data/mockDashboardData'
import { Icon } from './Icon'

export function AlertsPanel() {
  return <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div><h2 className="text-lg font-bold text-slate-900">Alerts</h2><p className="mt-1 text-sm text-slate-600">Items that may need your attention</p></div><div className="mt-4 space-y-3">{alerts.map((alert) => <article key={alert.title} className={`rounded-xl border p-4 ${alert.severity === 'Attention' ? 'border-amber-200 bg-amber-50' : 'border-blue-200 bg-blue-50'}`}><div className="flex gap-3"><span className={alert.severity === 'Attention' ? 'text-amber-700' : 'text-blue-700'}><Icon name="bell"/></span><div><h3 className="font-semibold text-slate-800">{alert.title}</h3><p className="mt-1 text-sm leading-5 text-slate-700">{alert.detail}</p></div></div></article>)}</div></section>
}
