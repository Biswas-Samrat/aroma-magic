// import { ArrowUpRight } from 'lucide-react'
// import { categoryCards } from '../../data/categories'
// import { Container } from '../common/Container'
// import { SectionHeading } from '../common/SectionHeading'

// export function CategorySection() {
//     return (
//         <section className="bg-[#fffaf9] py-18 md:py-20">
//             <Container>
//                 <SectionHeading
//                     eyebrow="Shop by mood"
//                     title="Find Your Favourite Scent"
//                     subtitle="From everyday home fragrance to gorgeous gifts, discover something made to brighten your space."
//                     align="center"
//                 />

//                 <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
//                     {categoryCards.map(({ title, subtitle, description, image }) => (
//                         <article key={title} className="group overflow-hidden rounded-[1.6rem] border border-[#f0dfe3] bg-white shadow-[0_14px_34px_rgba(72,49,53,0.05)] transition-transform duration-300 hover:-translate-y-1">
//                             <img src={image} alt={title} className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
//                             <div className="p-5">
//                                 <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#a85d6c]">Category</p>
//                                 <h3 className="mt-3 font-['Playfair_Display'] text-2xl text-[#2b2526]">{title}</h3>
//                                 <p className="mt-2 text-sm font-medium text-[#5b4a4d]">{subtitle}</p>
//                                 <p className="mt-3 text-sm leading-6 text-[#706568]">{description}</p>
//                                 <button
//                                     type="button"
//                                     className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#a85d6c] transition-colors hover:text-[#8a4f5d]"
//                                 >
//                                     Explore
//                                     <ArrowUpRight size={16} />
//                                 </button>
//                             </div>
//                         </article>
//                     ))}
//                 </div>
//             </Container>
//         </section>
//     )
// }
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { categoryCards } from '../../data/categories'
import { Container } from '../common/Container'

export function CategorySection() {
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
            className="relative overflow-hidden bg-[#fff9f8] py-14 sm:py-16 md:py-20 lg:py-24"
        >
            {/* Soft pink background details */}
            <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#f9dfe5]/50 blur-3xl" />

            <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#f7e0e5]/50 blur-3xl" />

            <Container>
                {/* Section heading */}
                <div
                    className={`mx-auto max-w-2xl text-center transition-all duration-900 ease-out ${isVisible
                            ? 'translate-y-0 opacity-100'
                            : 'translate-y-7 opacity-0'
                        }`}
                >
                    <div className="mb-4 flex items-center justify-center gap-3">
                        <span className="h-px w-9 bg-[#df8e9b]" />

                        <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#c76072]">
                            Shop by mood
                        </span>

                        <span className="h-px w-9 bg-[#df8e9b]" />
                    </div>

                    <h2 className="font-['Playfair_Display'] text-[36px] leading-[1.05] tracking-[-0.025em] text-[#2c2728] sm:text-4xl md:text-5xl lg:text-[52px]">
                        Find Your Favourite
                        <span className="ml-2 italic text-[#d36174]">
                            Scent
                        </span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-[14px] leading-7 text-[#75696c] sm:text-base sm:leading-7">
                        From everyday home fragrance to gorgeous gifts,
                        discover something made to brighten your space.
                    </p>
                </div>

                {/* Category grid */}
                <div className="relative mt-9 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-4 lg:gap-5">
                    {categoryCards.map(
                        (
                            {
                                title,
                                subtitle,
                                description,
                                image,
                            },
                            index,
                        ) => (
                            <article
                                key={title}
                                className={`group relative overflow-hidden rounded-[1.35rem] border border-[#efdce1] bg-white shadow-[0_12px_35px_rgba(77,45,53,0.055)] transition-all duration-700 ease-out hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(77,45,53,0.10)] ${isVisible
                                        ? 'translate-y-0 opacity-100'
                                        : 'translate-y-10 opacity-0'
                                    }`}
                                style={{
                                    transitionDelay: `${index * 120}ms`,
                                }}
                            >
                                {/* Image */}
                                <div className="relative h-[210px] overflow-hidden sm:h-[250px] md:h-[280px] lg:h-[300px]">
                                    <img
                                        src={image}
                                        alt={title}
                                        className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                                    />

                                    {/* Image overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#4d2631]/65 via-[#6e3544]/10 to-transparent opacity-90" />

                                    {/* Top category label */}
                                    <div className="absolute left-4 top-4">
                                        <span className="rounded-full border border-white/40 bg-white/20 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                                            {String(index + 1).padStart(
                                                2,
                                                '0',
                                            )}
                                        </span>
                                    </div>

                                    {/* Arrow */}
                                    <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur-md transition-all duration-500 group-hover:rotate-45 group-hover:bg-white/30">
                                        <ArrowUpRight
                                            size={16}
                                            strokeWidth={1.7}
                                        />
                                    </div>

                                    {/* Image title */}
                                    <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5">
                                        <p className="mb-1 text-[8px] font-semibold uppercase tracking-[0.22em] text-white/75">
                                            Aroma Magic
                                        </p>

                                        <h3 className="font-['Playfair_Display'] text-[23px] leading-tight text-white sm:text-2xl md:text-[27px]">
                                            {title}
                                        </h3>
                                    </div>
                                </div>

                                {/* Card content */}
                                <div className="p-4 sm:p-5">
                                    <p className="text-[11px] font-semibold leading-5 text-[#514346] sm:text-[12px]">
                                        {subtitle}
                                    </p>

                                    <p className="mt-2 hidden text-[11px] leading-5 text-[#827477] sm:block">
                                        {description}
                                    </p>

                                    <button
                                        type="button"
                                        className="group/button mt-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#c85d70] transition-colors duration-300 hover:text-[#a94d5e] sm:mt-5 sm:text-[11px]"
                                    >
                                        Explore

                                        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#e4bdc5] transition-all duration-300 group-hover/button:translate-x-1 group-hover/button:bg-[#f9e5e9]">
                                            <ArrowUpRight
                                                size={12}
                                                strokeWidth={1.8}
                                            />
                                        </span>
                                    </button>
                                </div>

                                {/* Bottom pink accent */}
                                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#d96779] transition-all duration-500 group-hover:w-full" />
                            </article>
                        ),
                    )}
                </div>
            </Container>
        </section>
    )
}