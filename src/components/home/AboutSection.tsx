import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Heart, Sparkles } from 'lucide-react'
import { Container } from '../common/Container'

export function AboutSection() {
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
            className="relative overflow-hidden bg-[#fff7f8] py-14 sm:py-16 md:py-20 lg:py-24"
        >
            {/* Soft background details */}
            <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#f9dfe5]/50 blur-3xl" />

            <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#f6dce2]/40 blur-3xl" />

            <Container>
                <div className="relative">
                    {/* Main content */}
                    <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14 xl:gap-20">
                        {/* Image */}
                        <div
                            className={`relative transition-all duration-1000 ease-out ${isVisible
                                    ? 'translate-x-0 opacity-100'
                                    : '-translate-x-10 opacity-0'
                                }`}
                        >
                            {/* Decorative frame */}
                            <div className="absolute -bottom-4 -left-4 h-28 w-28 rounded-bl-[2rem] border-b border-l border-[#e8b9c2] sm:-bottom-5 sm:-left-5" />

                            <div className="absolute -right-3 -top-3 h-20 w-20 rounded-tr-[1.5rem] border-r border-t border-[#e8b9c2] sm:-right-4 sm:-top-4" />

                            {/* Image wrapper */}
                            <div className="group relative overflow-hidden rounded-[1.7rem] border border-[#edcfd5] bg-[#f8e8eb] shadow-[0_20px_55px_rgba(91,49,60,0.10)]">
                                <img
                                    src="/abaout/abaout photo.jpg"
                                    alt="Aroma Magic fragrance products"
                                    className="h-[330px] w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04] sm:h-[390px] md:h-[440px] lg:h-[480px]"
                                />

                                {/* Soft image overlay */}
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#6e3544]/15 via-transparent to-white/5" />

                                {/* Floating badge */}
                                <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-full border border-white/70 bg-white/85 px-4 py-2.5 shadow-[0_8px_25px_rgba(70,39,45,0.10)] backdrop-blur-md sm:bottom-6 sm:left-6">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f8e3e7] text-[#d26375]">
                                        <Heart
                                            size={15}
                                            fill="currentColor"
                                            strokeWidth={1.4}
                                        />
                                    </div>

                                    <div>
                                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#493b3e]">
                                            Made with love
                                        </p>

                                        <p className="text-[9px] text-[#8a777b]">
                                            Small-batch fragrance
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Content */}
                        <div
                            className={`relative transition-all delay-150 duration-1000 ease-out ${isVisible
                                    ? 'translate-x-0 opacity-100'
                                    : 'translate-x-10 opacity-0'
                                }`}
                        >
                            {/* Eyebrow */}
                            <div className="flex items-center gap-3">
                                <span className="h-px w-9 bg-[#d96b7c]" />

                                <p className="text-[10px] font-semibold uppercase tracking-[0.27em] text-[#c55e70]">
                                    About Aroma Magic
                                </p>
                            </div>

                            {/* Heading */}
                            <h2 className="mt-5 max-w-xl font-['Playfair_Display'] text-[38px] leading-[1.05] tracking-[-0.025em] text-[#2c2728] sm:text-5xl md:text-[52px] lg:text-[54px] xl:text-[58px]">
                                A little bit of
                                <span className="block italic text-[#d45f73]">
                                    magic
                                </span>
                                for your home.
                            </h2>

                            {/* Accent */}
                            <div className="mt-6 flex items-center gap-2">
                                <span className="h-[2px] w-12 rounded-full bg-[#d96678]" />

                                <span className="h-1.5 w-1.5 rounded-full bg-[#e7a4ae]" />

                                <span className="h-1.5 w-1.5 rounded-full bg-[#efd0d5]" />
                            </div>

                            {/* Description */}
                            <p className="mt-6 max-w-xl text-[14px] leading-7 text-[#66585b] sm:text-[15px] sm:leading-8">
                                Aroma Magic creates beautiful hand-poured wax
                                melts, room scents, car fresheners, gifts and
                                more — using gorgeous fragrance oils designed
                                to make your home smell amazing.
                            </p>

                            {/* Mini features */}
                            <div className="mt-7 grid gap-3 sm:grid-cols-2 sm:gap-4">
                                <div className="group flex items-center gap-3 rounded-xl border border-[#efdde1] bg-white/70 px-4 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#e5bdc5] hover:bg-white">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f9e7ea] text-[#d26375]">
                                        <Sparkles
                                            size={16}
                                            strokeWidth={1.5}
                                        />
                                    </div>

                                    <div>
                                        <p className="text-[11px] font-semibold text-[#3a3234]">
                                            Beautiful fragrances
                                        </p>

                                        <p className="mt-0.5 text-[10px] text-[#837477]">
                                            Carefully selected scent blends
                                        </p>
                                    </div>
                                </div>

                                <div className="group flex items-center gap-3 rounded-xl border border-[#efdde1] bg-white/70 px-4 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#e5bdc5] hover:bg-white">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f9e7ea] text-[#d26375]">
                                        <Heart
                                            size={16}
                                            strokeWidth={1.5}
                                        />
                                    </div>

                                    <div>
                                        <p className="text-[11px] font-semibold text-[#3a3234]">
                                            Made with care
                                        </p>

                                        <p className="mt-0.5 text-[10px] text-[#837477]">
                                            Hand-poured in small batches
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Location / shipping */}
                            <div className="mt-6 flex flex-col gap-2 border-t border-[#eddde0] pt-5 text-[11px] text-[#685b5e] sm:flex-row sm:items-center sm:gap-6">
                                <span className="flex items-center gap-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#d76a7b]" />
                                    Based in Norwich, UK
                                </span>

                                <span className="hidden h-4 w-px bg-[#e3cdd1] sm:block" />

                                <span className="flex items-center gap-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#d76a7b]" />
                                    UK-wide shipping
                                </span>
                            </div>

                            {/* Learn more */}
                            <button
                                type="button"
                                className="group mt-7 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c85e70] transition-colors duration-300 hover:text-[#a94d5e]"
                            >
                                Discover our story

                                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e2b8c0] transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#f9e5e9]">
                                    <ArrowUpRight
                                        size={14}
                                        strokeWidth={1.7}
                                    />
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    )
}