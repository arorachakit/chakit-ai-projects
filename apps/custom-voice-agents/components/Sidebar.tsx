"use client";
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Settings, Bot, PhoneCall, Activity, BarChart2 } from 'lucide-react'
import clsx from 'clsx'
import ThemeToggle from './ThemeToggle'

const Item = ({
  href,
  label,
  icon: Icon,
  disabled = false,
}: {
  href: string
  label: string
  icon: any
  disabled?: boolean
}) => {
  const pathname = usePathname()
  const active = pathname === href
  return (
    <Link
      href={disabled ? '#' : href}
      aria-disabled={disabled}
      onClick={(e) => disabled && e.preventDefault()}
      className={clsx(
        'group relative flex-1 lg:flex-none items-center justify-center lg:justify-start gap-2 lg:gap-3 rounded-[12px] px-2 lg:px-3 py-2 min-h-[44px] lg:min-h-0 text-[14px] tracking-[-0.012em] transition-colors',
        disabled ? 'hidden lg:flex opacity-40 cursor-not-allowed' : 'flex hover:bg-[var(--cup-bg-3)]',
      )}
      style={
        active
          ? { background: 'var(--cup-bg-3)', color: 'var(--cup-ink)' }
          : { color: 'var(--cup-ink-2)' }
      }
    >
      {active && (
        <span
          className="hidden lg:block absolute left-0 top-2 bottom-2 w-[3px] rounded-full"
          style={{ background: 'var(--cup-accent)' }}
        />
      )}
      <Icon size={16} className="hidden sm:block" />
      <span>{label}</span>
    </Link>
  )
}

/* Desktop: a sticky column. Phone and tablet: a sticky top bar with a row of tabs. */
export default function Sidebar() {
  const appName = process.env.NEXT_PUBLIC_APP_NAME || 'Voice Agents'
  return (
    <aside
      className="w-full lg:w-64 shrink-0 px-4 pt-2 pb-1.5 sm:px-6 lg:p-4 sticky top-0 z-30 lg:h-screen flex flex-col border-b lg:border-b-0 lg:border-r"
      style={{
        background: 'var(--cup-surface)',
        borderColor: 'var(--cup-rule)',
      }}
    >
      <div className="mb-1 lg:mb-8 lg:px-2 flex lg:block items-center gap-3">
        <div className="flex items-center gap-2 lg:mb-2.5">
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ background: 'var(--cup-live)' }}
          />
          <span
            className="text-[15px] font-semibold tracking-[-0.022em]"
            style={{ color: 'var(--cup-ink)' }}
          >
            chakit<span style={{ color: 'var(--cup-accent-d)' }}>.ai</span>
          </span>
        </div>
        <div
          className="font-mono text-[10.5px] uppercase tracking-[0.18em]"
          style={{ color: 'var(--cup-ink-3)' }}
        >
          {appName}
        </div>
        <div className="ml-auto lg:hidden">
          <ThemeToggle />
        </div>
      </div>
      <nav aria-label="Dashboard" className="flex lg:flex-col gap-1">
        <Item href="/agents" label="Agents" icon={Bot} />
        <Item href="/live" label="Live" icon={PhoneCall} />
        <Item href="/calls" label="Calls" icon={Activity} />
        <Item href="/analytics" label="Analytics" icon={BarChart2} />
        <Item href="/settings" label="Settings" icon={Settings} disabled />
      </nav>
      <div
        className="hidden lg:block mt-auto pt-3"
        style={{ borderTop: '1px solid var(--cup-rule)' }}
      >
        <ThemeToggle variant="row" />
        <div
          className="px-3 pt-2 font-mono text-[10.5px] uppercase tracking-[0.18em]"
          style={{ color: 'var(--cup-ink-3)' }}
        >
          v · 1.0
        </div>
      </div>
    </aside>
  )
}
