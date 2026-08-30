export type NavigationItem = 'Dashboard' | 'Cognitive Analytics' | 'Game History' | 'Routines' | 'Alerts'
export interface Patient { name: string; age: number; relation: string; cognitiveScore: number; scoreLabel: string }
export interface SummaryMetric { label: string; value: string; detail: string; tone: 'teal' | 'blue' | 'amber' | 'violet' }
export interface PerformancePoint { day: string; score: number }
export interface Activity { title: string; time: string; detail: string; status: 'Completed' | 'Scheduled' }
export interface CareAlert { title: string; detail: string; severity: 'Reminder' | 'Attention' }
