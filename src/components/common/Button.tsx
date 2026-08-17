import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'primary' | 'secondary' | 'ghost'
    children: ReactNode
}

export function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
    const base =
        'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a85d6c] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60'

    const variants = {
        primary:
            'bg-[#a85d6c] text-white shadow-[0_12px_30px_rgba(168,93,108,0.18)] hover:bg-[#945962] active:bg-[#7e4a52]',
        secondary:
            'border border-[#e7d6d9] bg-white text-[#2b2526] hover:border-[#cf9aa5] hover:bg-[#fff8f7]',
        ghost: 'bg-transparent text-[#2b2526] hover:bg-[#f7eaee]',
    }

    return (
        <button type="button" className={`${base} ${variants[variant]} ${className}`} {...props}>
            {children}
        </button>
    )
}
