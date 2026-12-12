import type { ReactNode } from "react"

export function Hint({ children }: { children: ReactNode }) {
  return <p className="glass w-fit max-w-2xl rounded-glass-sm px-3 py-1.5 text-xs text-ink-soft">{children}</p>
}
