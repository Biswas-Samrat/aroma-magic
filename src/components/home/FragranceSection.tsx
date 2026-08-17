import { useEffect, useRef, useState } from 'react'
import {
    Check,
    Sparkles,
    Heart,
    ArrowUpRight,
} from 'lucide-react'
import { fragranceGroups } from '../../data/fragrances'
import { Container } from '../common/Container'

export function FragranceSection() {
    const [activeCategory, setActiveCategory] = useState(
        fragranceGroups[0].name,
    )

    const [isVisible, setIsVisible] = useState(false)

    const sectionRef = useRef<HTMLElement | null>(null)

    const activeGroup =
        fragranceGroups.find(
            (group) => group.name === activeCategory,
        ) ?? fragranceGroups[0]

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
                threshold: 0.1,
            },
        )

        observer.observe(section)

        return () => observer.disconnect()
    }, [])

    return (
        <section
            ref={sectionRef}
            id="fragrances"
            className="relative overflow-hidden bg-[#fff8f9] py-14 sm:py-16 md:py-20 lg:py-24"
        >
            {/* Soft pink background glow */}
            <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#f7dfe5]/60 blur-3xl" />

            <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-[#f8e3e8]/60 blur-3xl" />

            <Container>
                {/* Section heading */}
                <div
                    className={`mx-auto max-w-2xl text-center transition-all duration-900 ease-out ${isVisible
                            ? 'translate-y-0 opacity-100'
                            : 'translate-y-7 opacity-0'
                        }`}
                >
                    <div className="mb-4 flex items-center justify-center gap-3">
                        <span className="h-px w-9 bg-[#df9aa5]" />

                        <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#c76072]">
                            Fragrance Collection
                        </span>

                        <span className="h-px w-9 bg-[#df9aa5]" />
                    </div>

                    <h2 className="font-['Playfair_Display'] text-[36px] leading-[1.05] tracking-[-0.025em] text-[#2c2728] sm:text-4xl md:text-5xl lg:text-[52px]">
                        Find Your
                        <span className="ml-2 italic text-[#d36073]">
                            Signature Scent
                        </span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-[14px] leading-7 text-[#75696c] sm:text-base">
                        From fresh and clean to sweet, cosy and
                        perfume-inspired, there’s a scent for every mood.
                    </p>
                </div>

                {/* Main fragrance area */}
                <div
                    className={`relative mt-9 overflow-hidden rounded-[1.8rem] border border-[#eddae0] bg-white/75 p-4 shadow-[0_20px_60px_rgba(81,45,54,0.07)] backdrop-blur-sm transition-all delay-100 duration-1000 ease-out sm:mt-10 sm:p-5 lg:p-6 ${isVisible
                            ? 'translate-y-0 opacity-100'
                            : 'translate-y-8 opacity-0'
                        }`}
                >
                    {/* Category selector */}
                    <div className="relative overflow-x-auto pb-1">
                        <div className="flex min-w-max gap-2 sm:flex-wrap sm:justify-center">
                            {fragranceGroups.map((group) => {
                                const active =
                                    activeCategory === group.name

                                return (
                                    <button
                                        key={group.name}
                                        type="button"
                                        onClick={() =>
                                            setActiveCategory(group.name)
                                        }
                                        className={`group relative rounded-full px-4 py-2.5 text-[11px] font-semibold transition-all duration-300 sm:px-5 sm:text-xs ${active
                                                ? 'bg-[#d36073] text-white shadow-[0_8px_20px_rgba(207,91,111,0.22)]'
                                                : 'border border-[#efdce1] bg-[#fff7f8] text-[#65575a] hover:border-[#dfb6bf] hover:bg-[#fbecef] hover:text-[#c45c6e]'
                                            }`}
                                    >
                                        {group.name}

                                        {active && (
                                            <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-[#d36073]" />
                                        )}
                                    </button>
                                )
                            })}
                        </div>
                    </div>

                    {/* Content */}
                    <div className="mt-6 grid gap-5 lg:grid-cols-[0.72fr_1.28fr] lg:gap-6">
                        {/* Featured category panel */}
                        <div
                            className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#f7e0e5] via-[#fbecef] to-[#fff7f8] p-5 sm:p-6 lg:p-7"
                        >
                            {/* Decorative circles */}
                            <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full border border-[#e4b5bf]/50" />

                            <div className="pointer-events-none absolute -bottom-16 -left-10 h-36 w-36 rounded-full bg-white/40 blur-2xl" />

                            <div className="relative">
                                {/* Label */}
                                <div className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/65 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#c45d70] backdrop-blur-sm">
                                    <Sparkles
                                        size={12}
                                        strokeWidth={1.5}
                                    />

                                    Signature Notes
                                </div>

                                {/* Category title */}
                                <h3
                                    key={activeGroup.name}
                                    className="mt-5 font-['Playfair_Display'] text-3xl leading-tight text-[#30282a] transition-all duration-300 sm:text-4xl"
                                >
                                    {activeGroup.name}
                                </h3>

                                <p className="mt-3 max-w-sm text-[13px] leading-6 text-[#67585b] sm:text-sm sm:leading-7">
                                    Discover layered scents designed to lift,
                                    calm, cosy and indulge the senses.
                                </p>

                                {/* Featured notes */}
                                <div className="mt-6 space-y-2.5">
                                    {activeGroup.items
                                        .slice(0, 4)
                                        .map((item, index) => (
                                            <div
                                                key={item}
                                                className="flex items-center gap-3"
                                            >
                                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/75 text-[#d36073]">
                                                    <Check
                                                        size={12}
                                                        strokeWidth={2}
                                                    />
                                                </span>

                                                <span className="text-[12px] text-[#403537]">
                                                    {item}
                                                </span>
                                            </div>
                                        ))}
                                </div>

                                {/* Small footer */}
                                <div className="mt-7 flex items-center gap-2 border-t border-[#e8cbd1] pt-4">
                                    <Heart
                                        size={13}
                                        fill="currentColor"
                                        strokeWidth={1.3}
                                        className="text-[#d46576]"
                                    />

                                    <span className="text-[9px] font-medium uppercase tracking-[0.14em] text-[#806f73]">
                                        Something for every mood
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Fragrance items */}
                        <div className="grid grid-cols-12 gap-2.5 sm:gap-3">
                            {activeGroup.items.map((item, index) => {
                                /*
                                 * Mobile mixed grid:
                                 * Every 3rd item becomes wider.
                                 * Desktop returns to a regular grid.
                                 */
                                const mobileWidth =
                                    index % 3 === 0
                                        ? 'col-span-7'
                                        : 'col-span-5'

                                return (
                                    <div
                                        key={item}
                                        className={`group relative ${mobileWidth} min-h-[72px] overflow-hidden rounded-xl border border-[#efdee2] bg-white px-3 py-3 transition-all duration-500 hover:-translate-y-1 hover:border-[#dfb8c1] hover:bg-[#fff8f9] hover:shadow-[0_10px_25px_rgba(85,48,57,0.07)] sm:col-span-6 sm:min-h-[82px] sm:px-4 sm:py-4 lg:col-span-4`}
                                    >
                                        {/* Pink accent */}
                                        <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#d56577] transition-all duration-400 group-hover:w-full" />

                                        <div className="flex h-full items-center gap-2.5 sm:gap-3">
                                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f9e7ea] text-[#d46476] transition-transform duration-300 group-hover:scale-110">
                                                <Sparkles
                                                    size={13}
                                                    strokeWidth={1.4}
                                                />
                                            </span>

                                            <div className="min-w-0 flex-1">
                                                <p className="text-[11px] font-medium leading-4 text-[#393133] sm:text-xs sm:leading-5">
                                                    {item}
                                                </p>
                                            </div>

                                            <ArrowUpRight
                                                size={13}
                                                strokeWidth={1.5}
                                                className="shrink-0 text-[#d47a88] opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                                            />
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    )
}