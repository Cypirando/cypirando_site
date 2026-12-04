import type { ReactNode } from 'react'

export function Tag({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
      {children}
    </li>
  )
}
