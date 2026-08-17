import { useEffect, useRef, useState } from 'react'
import {
    Heart,
    Package,
    Sparkles,
    Star,
    ArrowUpRight,
} from 'lucide-react'

const highlights = [
    {
        icon: Heart,
        title: 'Hand-Poured',
        description: 'Made with care in small batches.',
        mobileClass: 'col-span-7',
    },
    {
        icon: Sparkles,
        title: 'Gorgeous Fragrances',
        description: 'Premium oils & beautiful scent combinations.',
        mobileClass: 'col-span-5',
    },
    {
        icon: Package,
        title: 'UK Shipping',
        description: 'Fast & reliable delivery across the UK.',
        mobileClass: 'col-span-5',
    },
    {
        icon: Star,
        title: 'Customer Loved',
        description: '100% Facebook recommendation rating.',
        mobileClass: 'col-span-7',
    },
]

export function TrustHighlights() {
    const sectionRef = useRef<HTMLElement | null>(null)
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const section = sectionRef.current

        if (!section) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true)
                    observer.disconnect()
                }
            },
            {
                threshold: 0.15,
            },
        )

        observer.observe(section)

        return () => observer.disconnect()
    }, [])

    return (
        <section
            ref={sectionRef}
            className="relative overflow-hidden bg-[#fff9f7] py-5 sm:py-6"
        >
            {/* Very subtle decorative glow */}
            <div className="pointer-events-none absolute -left-20 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-[#f8e3e7]/60 blur-3xl" />

            <div className="pointer-events-none absolute -right-20 top-0 h-44 w-44 rounded-full bg-[#f7e5e8]/50 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Small section label */}
                <div
                    className={`mb-4 flex items-center justify-center gap-3 transition-all duration-700 ${isVisible
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-3 opacity-0'
                        }`}
                >
                    <span className="h-px w-8 bg-[#e1a0aa]" />

                    <span className="text-[9px] font-semibold uppercase tracking-[0.26em] text-[#c96878]">
                        The Aroma Magic Difference
                    </span>

                    <span className="h-px w-8 bg-[#e1a0aa]" />
                </div>

                {/* Mobile: asymmetric / mixed grid
                    Desktop: four equal columns
                */}
                <div className="grid grid-cols-12 overflow-hidden rounded-[1.35rem] border border-[#efdfe3] bg-white shadow-[0_10px_35px_rgba(72,45,52,0.055)] lg:grid-cols-4">
                    {highlights.map(
                        (
                            {
                                icon: Icon,
                                title,
                                description,
                                mobileClass,
                            },
                            index,
                        ) => (
                            <div
                                key={title}
                                className={`
                                    group relative
                                    ${mobileClass}
                                    border-[#f0e0e3]
                                    p-4
                                    transition-all
                                    duration-700
                                    ease-out
                                    sm:p-5
                                    lg:col-span-1
                                    lg:border-b-0
                                    lg:border-r
                                    lg:p-5
                                    xl:p-6
                                    ${index === 0
                                        ? 'border-b border-r'
                                        : ''
                                    }
                                    ${index === 1
                                        ? 'border-b'
                                        : ''
                                    }
                                    ${index === 2
                                        ? 'border-r'
                                        : ''
                                    }
                                    ${index === 3
                                        ? 'border-t'
                                        : ''
                                    }
                                    lg:last:border-r-0
                                    ${isVisible
                                        ? 'translate-y-0 opacity-100'
                                        : 'translate-y-6 opacity-0'
                                    }
                                `}
                                style={{
                                    transitionDelay: `${index * 100}ms`,
                                }}
                            >
                                {/* Hover background */}
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#fff5f7] via-white to-white opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                                {/* Decorative corner */}
                                <div className="pointer-events-none absolute right-3 top-3 h-5 w-5 rounded-tr-lg border-r border-t border-[#f2dce0] opacity-0 transition-all duration-500 group-hover:opacity-100" />

                                <div className="relative flex h-full items-center gap-3 sm:gap-4">
                                    {/* Icon */}
                                    <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#efd4da] bg-[#fff8f9] text-[#d66376] transition-all duration-500 group-hover:scale-110 group-hover:border-[#e4b6be] group-hover:bg-[#fbeaec]">
                                        <Icon
                                            size={19}
                                            strokeWidth={1.45}
                                        />

                                        {/* Tiny accent */}
                                        <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-[#db7180] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                    </div>

                                    {/* Text */}
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-1.5">
                                            <h3 className="truncate text-[13px] font-semibold tracking-[-0.01em] text-[#30292b] transition-colors duration-300 group-hover:text-[#c65d70] sm:text-[14px]">
                                                {title}
                                            </h3>

                                            <ArrowUpRight
                                                size={12}
                                                strokeWidth={1.7}
                                                className="shrink-0 text-[#d77886] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                                            />
                                        </div>

                                        <p className="mt-1 line-clamp-2 text-[10px] leading-[1.45] text-[#796d70] sm:text-[11px] sm:leading-5">
                                            {description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ),
                    )}
                </div>

                {/* Bottom detail */}
                <div
                    className={`mt-3 flex items-center justify-center gap-2 transition-all duration-700 ${isVisible
                        ? 'opacity-100'
                        : 'opacity-0'
                        }`}
                >
                    <Heart
                        size={11}
                        strokeWidth={1.5}
                        className="text-[#d86b7b]"
                    />

                    <span className="text-[9px] font-medium uppercase tracking-[0.15em] text-[#88777a]">
                        Thoughtfully made for your home
                    </span>
                </div>
            </div>
        </section>
    )
}