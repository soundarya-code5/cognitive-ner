import type { ReactNode } from 'react'
import { Sidebar } from '../components/Sidebar'

export function CaregiverLayout({ children }: { children: ReactNode }) { return <div className="min-h-screen bg-slate-50 lg:flex"><Sidebar/><main className="min-w-0 flex-1">{children}</main></div> }
