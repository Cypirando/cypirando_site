import type { ComponentProps } from 'react'

type Variant = 'primary' | 'secondary'

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60'

const variants: Record<Variant, string> = {
  primary:
    'bg-accent-700 text-white hover:bg-accent-800 dark:bg-accent-400 dark:text-zinc-950 dark:hover:bg-accent-300',
  secondary:
    'border border-zinc-300 text-zinc-900 hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-100 dark:hover:border-zinc-500 dark:hover:bg-zinc-900',
}

function buttonClass(variant: Variant = 'primary', className = '') {
  return `${base} ${variants[variant]} ${className}`
}

/** React 19: `ref` is a regular prop, no forwardRef needed. */
export function ButtonLink({
  variant = 'primary',
  className,
  ref,
  children,
  ...props
}: ComponentProps<'a'> & { variant?: Variant }) {
  return (
    <a ref={ref} className={buttonClass(variant, className)} {...props}>
      {children}
    </a>
  )
}

export function IconButton({ className = '', ref, ...props }: ComponentProps<'button'>) {
  return (
    <button
      ref={ref}
      type="button"
      className={`inline-flex size-10 items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 ${className}`}
      {...props}
    />
  )
}
