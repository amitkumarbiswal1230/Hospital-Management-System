import { motion } from 'framer-motion'

// Heartbeat-style loader — an ECG pulse line, tying every loading state
// back to the hospital brand instead of a generic spinner.
export function PulseLoader({ label = 'Loading…' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4">
      <svg width="140" height="48" viewBox="0 0 140 48" fill="none">
        <path
          d="M0 24 H35 L45 6 L58 42 L68 24 H140"
          stroke="url(#pulseGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          strokeDasharray="400"
          className="animate-pulse-line"
        />
        <defs>
          <linearGradient id="pulseGradient" x1="0" y1="0" x2="140" y2="0">
            <stop offset="0%" stopColor="#1f81f7" />
            <stop offset="100%" stopColor="#0abd9c" />
          </linearGradient>
        </defs>
      </svg>
      <p className="text-sm text-slate-400 font-medium">{label}</p>
    </div>
  )
}

// Skeleton block for content placeholders while data "loads"
export function Skeleton({ className = '' }) {
  return <div className={`animate-pulse rounded-lg bg-slate-200/70 dark:bg-white/10 ${className}`} />
}

export function CardSkeleton() {
  return (
    <div className="card-surface space-y-3">
      <Skeleton className="h-4 w-1/2" />
      <Skeleton className="h-8 w-2/3" />
      <Skeleton className="h-3 w-1/3" />
    </div>
  )
}
