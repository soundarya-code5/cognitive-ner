import { useEffect, useState } from 'react'
import { CaregiverDashboard } from './pages/CaregiverDashboard'
import { CognitiveAnalytics } from './pages/CognitiveAnalytics'
import { GameHistory } from './pages/GameHistory'
import { Routines } from './pages/Routines'
import { Alerts } from './pages/Alerts'
const pages = { '#analytics': CognitiveAnalytics, '#games': GameHistory, '#routines': Routines, '#alerts': Alerts }
export default function App() { const [hash, setHash] = useState(window.location.hash); useEffect(() => { const update = () => setHash(window.location.hash); window.addEventListener('hashchange', update); return () => window.removeEventListener('hashchange', update) }, []); const Page = pages[hash as keyof typeof pages] ?? CaregiverDashboard; return <Page/> }
