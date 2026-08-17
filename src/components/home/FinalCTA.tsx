// import { ArrowRight, MessageCircleMore } from 'lucide-react'
// import { Button } from '../common/Button'
// import { Container } from '../common/Container'

// export function FinalCTA() {
//     return (
//         <section className="bg-[#f9eff1] py-18 md:py-20">
//             <Container>
//                 <div className="rounded-[2rem] border border-[#f0dfe3] bg-[linear-gradient(135deg,#f8e9ec_0%,#fff9f7_52%,#f9eff1_100%)] p-6 shadow-[0_18px_40px_rgba(72,49,53,0.04)] md:p-8 lg:p-10">
//                     <div className="flex flex-col gap-6 text-center lg:flex-row lg:items-center lg:justify-between lg:text-left">
//                         <div>
//                             <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#a85d6c]">Ready when you are</p>
//                             <h2 className="mt-3 font-['Playfair_Display'] text-4xl text-[#2b2526] md:text-5xl">
//                                 Ready to Make Your Home Smell Amazing?
//                             </h2>
//                             <p className="mt-4 max-w-2xl text-base leading-7 text-[#5a4448] md:text-lg">
//                                 Discover your next favourite fragrance and find a little bit of Aroma Magic.
//                             </p>
//                         </div>

//                         <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
//                             <Button className="h-12 gap-2 px-6 text-base">
//                                 Shop Wax Melts
//                                 <ArrowRight size={18} />
//                             </Button>
//                             <Button variant="secondary" className="h-12 gap-2 px-6 text-base">
//                                 Explore Mystery Boxes
//                             </Button>
//                             <Button variant="ghost" className="h-12 gap-2 border border-[#efdfe3] bg-white px-6 text-base text-[#2b2526]">
//                                 <MessageCircleMore size={18} />
//                                 Message Aroma Magic
//                             </Button>
//                         </div>
//                     </div>
//                 </div>
//             </Container>
//         </section>
//     )
// }

import { useEffect, useRef, useState } from 'react'
import {
    ArrowRight,
    MessageCircleMore,
    Sparkles,
    Heart,
} from 'lucide-react'
import { Button } from '../common/Button'
import { Container } from '../common/Container'

export function FinalCTA() {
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
            className="relative overflow-hidden bg-[#fff8f9] py-12 sm:py-14 md:py-16 lg:py-20"
        >
            {/* Background glow */}
            <div className="pointer-events-none absolute -left-32 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#f6dce2] opacity-60 blur-3xl" />

            <div className="pointer-events-none absolute -right-32 -top-20 h-80 w-80 rounded-full bg-[#f8e4e8] opacity-70 blur-3xl" />

            <Container>
                <div
                    className={`relative overflow-hidden rounded-[2rem] border border-[#ebcfd5] bg-gradient-to-br from-[#f8e2e7] via-[#fff8f8] to-[#f9e9ec] px-5 py-8 shadow-[0_22px_65px_rgba(91,48,59,0.09)] transition-all duration-1000 ease-out sm:px-7 sm:py-9 md:px-10 md:py-11 lg:px-12 lg:py-12 ${isVisible
                            ? 'translate-y-0 opacity-100'
                            : 'translate-y-8 opacity-0'
                        }`}
                >
                    {/* Decorative circles */}
                    <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-[#e9bec7]/60" />

                    <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full border border-[#e9bec7]/50" />

                    <div className="pointer-events-none absolute -bottom-16 -left-10 h-36 w-36 rounded-full bg-[#f4d5dc]/40 blur-2xl" />

                    {/* Small decorative icon */}
                    <div
                        className={`pointer-events-none absolute right-8 top-8 hidden transition-all delay-500 duration-1000 sm:block ${isVisible
                                ? 'rotate-0 scale-100 opacity-100'
                                : 'rotate-12 scale-75 opacity-0'
                            }`}
                    >
                        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#e5b7c0] bg-white/50 text-[#d66577] backdrop-blur-sm">
                            <Sparkles
                                size={19}
                                strokeWidth={1.4}
                            />
                        </div>
                    </div>

                    <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
                        {/* Content */}
                        <div className="max-w-2xl text-center lg:text-left">
                            {/* Eyebrow */}
                            <div className="mb-4 flex items-center justify-center gap-3 lg:justify-start">
                                <span className="h-px w-8 bg-[#d96b7c]" />

                                <p className="text-[10px] font-semibold uppercase tracking-[0.27em] text-[#c55d70]">
                                    Ready when you are
                                </p>

                                <span className="h-px w-8 bg-[#d96b7c] lg:hidden" />
                            </div>

                            {/* Heading */}
                            <h2 className="font-['Playfair_Display'] text-[34px] leading-[1.05] tracking-[-0.025em] text-[#2d2729] sm:text-4xl md:text-5xl lg:text-[48px] xl:text-[52px]">
                                Ready to make your home
                                <span className="block italic text-[#d45f73]">
                                    smell amazing?
                                </span>
                            </h2>

                            {/* Description */}
                            <p className="mx-auto mt-4 max-w-xl text-[14px] leading-7 text-[#66585b] sm:text-[15px] lg:mx-0">
                                Discover your next favourite fragrance and find
                                a little bit of Aroma Magic for your home.
                            </p>

                            {/* Trust detail */}
                            <div className="mt-5 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.15em] text-[#8a777b] lg:justify-start">
                                <Heart
                                    size={12}
                                    fill="currentColor"
                                    strokeWidth={1.3}
                                    className="text-[#d96a7b]"
                                />

                                <span>
                                    Hand-poured with love in the UK
                                </span>
                            </div>
                        </div>

                        {/* Actions */}
                        <div
                            className={`relative flex w-full flex-col gap-2.5 transition-all delay-200 duration-1000 sm:mx-auto sm:max-w-xl sm:flex-row sm:flex-wrap sm:justify-center lg:mx-0 lg:w-auto lg:max-w-none lg:flex-col xl:flex-row ${isVisible
                                    ? 'translate-y-0 opacity-100'
                                    : 'translate-y-5 opacity-0'
                                }`}
                        >
                            <Button
                                className="h-[50px] w-full gap-2 rounded-[5px] bg-[#d46175] px-6 text-[13px] font-medium text-white shadow-[0_8px_20px_rgba(199,88,108,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#c65469] hover:shadow-[0_12px_25px_rgba(199,88,108,0.24)] sm:w-auto"
                            >
                                Shop Wax Melts
                                <ArrowRight
                                    size={17}
                                    strokeWidth={1.8}
                                />
                            </Button>

                            <Button
                                variant="secondary"
                                className="h-[50px] w-full rounded-[5px] border border-[#dfaeb8] bg-white/50 px-6 text-[13px] font-medium text-[#c65e70] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d28e9a] hover:bg-white sm:w-auto"
                            >
                                Explore Mystery Boxes
                            </Button>

                            <Button
                                variant="ghost"
                                className="h-[50px] w-full gap-2 rounded-[5px] border border-[#e5cbd0] bg-white/70 px-6 text-[13px] font-medium text-[#44383b] shadow-none backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#dcb5bc] hover:bg-white sm:w-auto"
                            >
                                <MessageCircleMore
                                    size={17}
                                    strokeWidth={1.7}
                                />
                                Message Aroma Magic
                            </Button>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    )
}