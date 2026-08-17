import { useEffect, useRef, useState } from 'react'
import {
    ArrowRight,
    Gift,
    Sparkles,
    Heart,
    ArrowUpRight,
} from 'lucide-react'
import { Button } from '../common/Button'
import { Container } from '../common/Container'

const highlightItems = [
    {
        text: 'Beautifully presented',
        icon: Sparkles,
    },
    {
        text: 'Perfect for gifting',
        icon: Gift,
    },
    {
        text: 'Handmade selections',
        icon: Heart,
    },
    {
        text: 'Great for birthdays & celebrations',
        icon: Gift,
    },
]

export function GiftSection() {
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
                threshold: 0.12,
            },
        )

        observer.observe(section)

        return () => observer.disconnect()
    }, [])

    return (
        <section
            ref={sectionRef}
            id="gifts"
            className="relative overflow-hidden bg-[#fff8f9] py-14 sm:py-16 md:py-20 lg:py-24"
        >
            {/* Soft pink background decoration */}
            <div className="pointer-events-none absolute -left-36 top-20 h-80 w-80 rounded-full bg-[#f7dfe5]/55 blur-3xl" />

            <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[#f8e3e8]/60 blur-3xl" />

            <Container>
                <div
                    className={`relative grid overflow-hidden rounded-[2rem] border border-[#ebd3d8] bg-gradient-to-br from-[#f8e5e9] via-[#fffafa] to-[#faecef] p-3 shadow-[0_22px_65px_rgba(84,47,57,0.08)] transition-all duration-1000 ease-out sm:p-4 md:p-5 lg:grid-cols-[0.95fr_1.05fr] lg:gap-5 lg:p-6 ${isVisible
                            ? 'translate-y-0 opacity-100'
                            : 'translate-y-8 opacity-0'
                        }`}
                >
                    {/* Decorative circles */}
                    <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full border border-[#e7bac3]/50" />

                    <div className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full border border-[#e8c3ca]/40" />

                    {/* Image */}
                    <div
                        className={`group relative min-h-[300px] overflow-hidden rounded-[1.5rem] transition-all delay-150 duration-1000 ease-out sm:min-h-[380px] md:min-h-[430px] lg:min-h-[500px] ${isVisible
                                ? 'translate-x-0 opacity-100'
                                : '-translate-x-8 opacity-0'
                            }`}
                    >
                        <img
                            src="/gift/gift.jpg"
                            alt="Beautiful Aroma Magic gift collection"
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                        />

                        {/* Image overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#4e2934]/55 via-[#5c303c]/5 to-transparent" />

                        {/* Top badge */}
                        <div className="absolute left-4 top-4 sm:left-5 sm:top-5">
                            <div className="flex items-center gap-2 rounded-full border border-white/40 bg-white/20 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                                <Gift
                                    size={13}
                                    strokeWidth={1.6}
                                />
                                Gift Collection
                            </div>
                        </div>

                        {/* Bottom image message */}
                        <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6">
                            <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-white/70">
                                Made for special moments
                            </p>

                            <h3 className="mt-1 font-['Playfair_Display'] text-2xl leading-tight text-white sm:text-3xl">
                                Something lovely,
                                <span className="block italic">
                                    for someone lovely.
                                </span>
                            </h3>
                        </div>
                    </div>

                    {/* Content */}
                    <div
                        className={`relative flex flex-col justify-center px-2 py-6 transition-all delay-250 duration-1000 ease-out sm:px-4 sm:py-8 lg:px-7 lg:py-8 ${isVisible
                                ? 'translate-x-0 opacity-100'
                                : 'translate-x-8 opacity-0'
                            }`}
                    >
                        {/* Eyebrow */}
                        <div className="flex items-center gap-3">
                            <span className="h-px w-9 bg-[#d9697b]" />

                            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#c45d70]">
                                Gift Ideas
                            </p>
                        </div>

                        {/* Heading */}
                        <h2 className="mt-5 max-w-xl font-['Playfair_Display'] text-[36px] leading-[1.04] tracking-[-0.025em] text-[#2d2729] sm:text-4xl md:text-5xl lg:text-[50px]">
                            Beautiful gifts
                            <span className="block italic text-[#d36073]">
                                for every occasion.
                            </span>
                        </h2>

                        {/* Description */}
                        <p className="mt-5 max-w-xl text-[14px] leading-7 text-[#685a5d] sm:text-[15px] sm:leading-7">
                            From scented treats to beautiful champagne glasses
                            and thoughtful gift ideas, find something special
                            for birthdays, celebrations and just-because
                            moments.
                        </p>

                        {/* Highlight grid */}
                        <div className="mt-7 grid grid-cols-2 gap-2.5 sm:gap-3">
                            {highlightItems.map(
                                ({ text, icon: Icon }, index) => (
                                    <div
                                        key={text}
                                        className={`group relative overflow-hidden rounded-xl border border-[#ecd9de] bg-white/65 p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#dfb9c2] hover:bg-white hover:shadow-[0_10px_25px_rgba(78,43,52,0.06)] ${index === 3
                                                ? 'col-span-2 sm:col-span-1'
                                                : ''
                                            }`}
                                    >
                                        <div className="flex items-center gap-2.5">
                                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f9e5e9] text-[#d36375] transition-transform duration-300 group-hover:scale-105">
                                                <Icon
                                                    size={15}
                                                    strokeWidth={1.5}
                                                />
                                            </span>

                                            <span className="text-[10px] font-medium leading-4 text-[#433638] sm:text-[11px]">
                                                {text}
                                            </span>
                                        </div>

                                        {/* Pink hover line */}
                                        <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#d46375] transition-all duration-300 group-hover:w-full" />
                                    </div>
                                ),
                            )}
                        </div>

                        {/* Actions */}
                        <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                            <Button
                                className="h-12 w-full gap-2 rounded-[5px] bg-[#d36073] px-6 text-[13px] font-medium text-white shadow-[0_8px_20px_rgba(199,88,108,0.17)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#c55368] hover:shadow-[0_12px_25px_rgba(199,88,108,0.23)] sm:w-auto"
                            >
                                Explore Gift Ideas
                                <ArrowRight
                                    size={17}
                                    strokeWidth={1.8}
                                />
                            </Button>

                            <button
                                type="button"
                                className="group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#b75a6c] transition-colors hover:text-[#934858]"
                            >
                                Ask about current designs

                                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#dfbbc3] transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#f9e5e9]">
                                    <ArrowUpRight
                                        size={12}
                                        strokeWidth={1.7}
                                    />
                                </span>
                            </button>
                        </div>

                        {/* Small trust line */}
                        <div className="mt-6 flex items-center gap-2 border-t border-[#ead8dc] pt-4">
                            <Sparkles
                                size={13}
                                className="text-[#d26577]"
                                strokeWidth={1.5}
                            />

                            <span className="text-[9px] font-medium uppercase tracking-[0.14em] text-[#806f73]">
                                Thoughtful gifts, beautifully presented
                            </span>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    )
}