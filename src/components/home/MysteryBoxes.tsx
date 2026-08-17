// import { useEffect, useRef, useState } from 'react'
// import {
//     ArrowRight,
//     Gift,
//     Sparkles,
//     Star,
//     ArrowUpRight,
// } from 'lucide-react'
// import { Button } from '../common/Button'
// import { Container } from '../common/Container'

// const boxes = [
//     {
//         price: '£10',
//         value: '£20+',
//         title: 'Box',
//         note: 'A lovely little surprise to enjoy.',
//     },
//     {
//         price: '£15',
//         value: '£30+',
//         title: 'Box',
//         note: 'A bit bigger, lots more to love.',
//     },
//     {
//         price: '£20',
//         value: '£40+',
//         title: 'Mega Box',
//         note: 'Wider choice and more hidden gems.',
//     },
//     {
//         price: '£25',
//         value: '£50+',
//         title: 'Ultimate Box',
//         note: 'A seriously good scent-filled pick.',
//     },
//     {
//         price: '£30',
//         value: '£60+',
//         title: 'Jackpot Box',
//         note: 'The biggest surprise of all.',
//     },
// ]

// export function MysteryBoxes() {
//     const sectionRef = useRef<HTMLElement | null>(null)
//     const [isVisible, setIsVisible] = useState(false)

//     useEffect(() => {
//         const section = sectionRef.current

//         if (!section) return

//         const observer = new IntersectionObserver(
//             ([entry]) => {
//                 if (entry.isIntersecting) {
//                     setIsVisible(true)
//                     observer.disconnect()
//                 }
//             },
//             {
//                 threshold: 0.1,
//             },
//         )

//         observer.observe(section)

//         return () => observer.disconnect()
//     }, [])

//     return (
//         <section
//             ref={sectionRef}
//             id="mystery-boxes"
//             className="relative overflow-hidden bg-[#fff8f9] py-14 sm:py-16 md:py-20 lg:py-24"
//         >
//             {/* Background decoration */}
//             <div className="pointer-events-none absolute -left-36 top-10 h-80 w-80 rounded-full bg-[#f7dce3]/55 blur-3xl" />

//             <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#f8e4e8]/60 blur-3xl" />

//             <Container>
//                 <div
//                     className={`relative overflow-hidden rounded-[2rem] border border-[#ebd1d7] bg-gradient-to-br from-[#f8e2e7] via-[#fffafa] to-[#faedf0] p-5 shadow-[0_22px_65px_rgba(82,45,55,0.08)] transition-all duration-1000 ease-out sm:p-7 md:p-8 lg:p-10 ${isVisible
//                             ? 'translate-y-0 opacity-100'
//                             : 'translate-y-8 opacity-0'
//                         }`}
//                 >
//                     {/* Decorative circles */}
//                     <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full border border-[#e5b8c2]/50" />

//                     <div className="pointer-events-none absolute -right-7 -top-7 h-28 w-28 rounded-full border border-[#e5b8c2]/40" />

//                     <div className="pointer-events-none absolute -bottom-20 -left-16 h-44 w-44 rounded-full bg-white/40 blur-2xl" />

//                     <div className="relative z-10 grid gap-9 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-12">
//                         {/* Intro content */}
//                         <div
//                             className={`transition-all delay-100 duration-1000 ease-out ${isVisible
//                                     ? 'translate-x-0 opacity-100'
//                                     : '-translate-x-8 opacity-0'
//                                 }`}
//                         >
//                             {/* Eyebrow */}
//                             <div className="flex items-center gap-3">
//                                 <span className="h-px w-9 bg-[#d86a7b]" />

//                                 <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#c45c6f]">
//                                     Mystery Boxes
//                                 </p>
//                             </div>

//                             {/* Heading */}
//                             <h2 className="mt-5 max-w-lg font-['Playfair_Display'] text-[36px] leading-[1.04] tracking-[-0.025em] text-[#2d2729] sm:text-4xl md:text-5xl lg:text-[49px]">
//                                 You choose the budget.
//                                 <span className="block italic text-[#d36073]">
//                                     We choose the surprise.
//                                 </span>
//                             </h2>

//                             {/* Description */}
//                             <p className="mt-5 max-w-lg text-[14px] leading-7 text-[#67595c] sm:text-[15px]">
//                                 Packed with gorgeous Aroma Magic goodies —
//                                 and the bigger the box, the bigger the
//                                 surprise.
//                             </p>

//                             {/* Small visual statement */}
//                             <div className="mt-6 flex items-center gap-3">
//                                 <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/75 text-[#d26073] shadow-sm">
//                                     <Gift
//                                         size={17}
//                                         strokeWidth={1.5}
//                                     />
//                                 </div>

//                                 <div>
//                                     <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#45383b]">
//                                         More value. More surprises.
//                                     </p>

//                                     <p className="mt-0.5 text-[10px] text-[#847477]">
//                                         Every box is carefully selected.
//                                     </p>
//                                 </div>
//                             </div>

//                             {/* Quick value list */}
//                             <div className="mt-6 hidden space-y-2.5 sm:block">
//                                 {boxes.slice(0, 3).map(
//                                     ({ price, value, title }) => (
//                                         <div
//                                             key={price}
//                                             className="flex items-center justify-between rounded-xl border border-[#ead9dd] bg-white/65 px-4 py-2.5 text-[11px] transition-all duration-300 hover:bg-white"
//                                         >
//                                             <span className="font-semibold text-[#3c3234]">
//                                                 {price} {title}
//                                             </span>

//                                             <span className="text-[#bd5b6d]">
//                                                 {value} worth
//                                             </span>
//                                         </div>
//                                     ),
//                                 )}
//                             </div>

//                             {/* Buttons */}
//                             <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
//                                 <Button
//                                     className="h-12 w-full gap-2 rounded-[5px] bg-[#d36073] px-6 text-[13px] font-medium text-white shadow-[0_8px_20px_rgba(198,86,107,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#c55268] hover:shadow-[0_12px_25px_rgba(198,86,107,0.25)] sm:w-auto"
//                                 >
//                                     Choose Your Mystery Box
//                                     <ArrowRight
//                                         size={17}
//                                         strokeWidth={1.8}
//                                     />
//                                 </Button>

//                                 <Button
//                                     variant="secondary"
//                                     className="h-12 w-full rounded-[5px] border border-[#ddb5bd] bg-white/60 px-6 text-[13px] font-medium text-[#c25c6d] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white sm:w-auto"
//                                 >
//                                     See What's Inside
//                                 </Button>
//                             </div>

//                             {/* Limited message */}
//                             <div className="mt-5 flex items-center gap-2">
//                                 <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#d26073]" />

//                                 <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#9a5966]">
//                                     Limited Mystery Boxes available
//                                 </p>
//                             </div>
//                         </div>

//                         {/* Box cards */}
//                         <div
//                             className={`grid grid-cols-12 gap-2.5 transition-all delay-200 duration-1000 ease-out sm:gap-3 ${isVisible
//                                     ? 'translate-x-0 opacity-100'
//                                     : 'translate-x-8 opacity-0'
//                                 }`}
//                         >
//                             {boxes.map(
//                                 (
//                                     { price, value, title, note },
//                                     index,
//                                 ) => {
//                                     /*
//                                      * Mobile mixed grid:
//                                      *
//                                      * 1st  = full width
//                                      * 2nd/3rd = half width
//                                      * 4th/5th = half width
//                                      *
//                                      * Desktop = regular 2/3-column grid.
//                                      */
//                                     const mobileClass =
//                                         index === 0
//                                             ? 'col-span-12 min-h-[150px]'
//                                             : 'col-span-6 min-h-[145px]'

//                                     return (
//                                         <div
//                                             key={price}
//                                             className={`group relative overflow-hidden rounded-[1.25rem] border border-[#ead7dc] bg-white/80 p-4 shadow-[0_10px_30px_rgba(78,44,53,0.05)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#ddb4bd] hover:bg-white hover:shadow-[0_16px_35px_rgba(78,44,53,0.09)] sm:p-5 lg:col-span-4 lg:min-h-[175px] ${index === 0
//                                                     ? 'lg:col-span-8'
//                                                     : ''
//                                                 } ${mobileClass}`}
//                                         >
//                                             {/* Number */}
//                                             <span className="absolute right-3 top-3 text-[9px] font-semibold tracking-[0.12em] text-[#dca3ad]">
//                                                 {String(index + 1).padStart(
//                                                     2,
//                                                     '0',
//                                                 )}
//                                             </span>

//                                             {/* Decorative sparkle */}
//                                             <Sparkles
//                                                 size={15}
//                                                 strokeWidth={1.3}
//                                                 className="absolute bottom-4 right-4 text-[#efd1d6] transition-all duration-500 group-hover:rotate-12 group-hover:text-[#d88997]"
//                                             />

//                                             {/* Price */}
//                                             <div className="flex items-start justify-between gap-2">
//                                                 <div>
//                                                     <p className="font-['Playfair_Display'] text-[34px] leading-none text-[#2d2729] sm:text-4xl">
//                                                         {price}
//                                                     </p>

//                                                     <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#c25c6e]">
//                                                         {title}
//                                                     </p>
//                                                 </div>

//                                                 <span className="rounded-full bg-[#f9e6ea] px-2 py-1 text-[9px] font-semibold text-[#b95769]">
//                                                     {value}
//                                                 </span>
//                                             </div>

//                                             {/* Value */}
//                                             <p className="mt-4 text-[11px] font-semibold text-[#c05b6c]">
//                                                 {value} worth
//                                             </p>

//                                             {/* Note */}
//                                             <p className="mt-1.5 max-w-[210px] text-[10px] leading-5 text-[#7b6c70]">
//                                                 {note}
//                                             </p>

//                                             {/* Hover accent */}
//                                             <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#d36073] transition-all duration-500 group-hover:w-full" />

//                                             {/* Arrow */}
//                                             <div className="absolute bottom-3 right-3 flex h-6 w-6 items-center justify-center rounded-full border border-[#ebd1d7] text-[#cf6576] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100">
//                                                 <ArrowUpRight
//                                                     size={11}
//                                                     strokeWidth={1.7}
//                                                 />
//                                             </div>
//                                         </div>
//                                     )
//                                 },
//                             )}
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
    Gift,
    Sparkles,
    ArrowUpRight,
} from 'lucide-react'
import { Button } from '../common/Button'
import { Container } from '../common/Container'

const boxes = [
    {
        price: '£10',
        value: '£20+',
        title: 'Box',
        note: 'A lovely little surprise to enjoy.',
    },
    {
        price: '£15',
        value: '£30+',
        title: 'Box',
        note: 'A bit bigger, lots more to love.',
    },
    {
        price: '£20',
        value: '£40+',
        title: 'Mega Box',
        note: 'Wider choice and more hidden gems.',
    },
    {
        price: '£25',
        value: '£50+',
        title: 'Ultimate Box',
        note: 'A seriously good scent-filled pick.',
    },
    {
        price: '£30',
        value: '£60+',
        title: 'Jackpot Box',
        note: 'The biggest surprise of all.',
    },
]

export function MysteryBoxes() {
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
                threshold: 0.1,
            },
        )

        observer.observe(section)

        return () => observer.disconnect()
    }, [])

    return (
        <section
            ref={sectionRef}
            id="mystery-boxes"
            className="relative overflow-hidden bg-[#fff8f9] py-14 sm:py-16 md:py-20 lg:py-24"
        >
            {/* Background decoration */}
            <div className="pointer-events-none absolute -left-36 top-10 h-80 w-80 rounded-full bg-[#f7dce3]/55 blur-3xl" />

            <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#f8e4e8]/60 blur-3xl" />

            <Container>
                <div
                    className={`relative overflow-hidden rounded-[2rem] border border-[#ebd1d7] bg-gradient-to-br from-[#f8e2e7] via-[#fffafa] to-[#faedf0] p-5 shadow-[0_22px_65px_rgba(82,45,55,0.08)] transition-all duration-1000 ease-out sm:p-7 md:p-8 lg:p-10 ${isVisible
                            ? 'translate-y-0 opacity-100'
                            : 'translate-y-8 opacity-0'
                        }`}
                >
                    {/* Decorative circles */}
                    <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full border border-[#e5b8c2]/50" />

                    <div className="pointer-events-none absolute -right-7 -top-7 h-28 w-28 rounded-full border border-[#e5b8c2]/40" />

                    <div className="pointer-events-none absolute -bottom-20 -left-16 h-44 w-44 rounded-full bg-white/40 blur-2xl" />

                    <div className="relative z-10 grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-10">
                        {/* LEFT CONTENT */}
                        <div
                            className={`transition-all delay-100 duration-1000 ease-out ${isVisible
                                    ? 'translate-x-0 opacity-100'
                                    : '-translate-x-8 opacity-0'
                                }`}
                        >
                            {/* Eyebrow */}
                            <div className="flex items-center gap-3">
                                <span className="h-px w-9 bg-[#d86a7b]" />

                                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#c45c6f]">
                                    Mystery Boxes
                                </p>
                            </div>

                            {/* Heading */}
                            <h2 className="mt-4 max-w-lg font-['Playfair_Display'] text-[34px] leading-[1.04] tracking-[-0.025em] text-[#2d2729] sm:text-4xl md:text-5xl lg:text-[46px]">
                                You choose the budget.
                                <span className="block italic text-[#d36073]">
                                    We choose the surprise.
                                </span>
                            </h2>

                            {/* Description */}
                            <p className="mt-4 max-w-lg text-[13px] leading-6 text-[#67595c] sm:text-[14px] sm:leading-7">
                                Packed with gorgeous Aroma Magic goodies —
                                and the bigger the box, the bigger the
                                surprise.
                            </p>

                            {/* Small visual statement */}
                            <div className="mt-5 flex items-center gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/75 text-[#d26073] shadow-sm">
                                    <Gift
                                        size={16}
                                        strokeWidth={1.5}
                                    />
                                </div>

                                <div>
                                    <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#45383b]">
                                        More value. More surprises.
                                    </p>

                                    <p className="mt-0.5 text-[10px] text-[#847477]">
                                        Every box is carefully selected.
                                    </p>
                                </div>
                            </div>

                            {/* Quick value list */}
                            <div className="mt-5 hidden space-y-2 sm:block">
                                {boxes.slice(0, 3).map(
                                    ({ price, value, title }) => (
                                        <div
                                            key={price}
                                            className="flex items-center justify-between rounded-xl border border-[#ead9dd] bg-white/65 px-4 py-2 text-[11px] transition-all duration-300 hover:bg-white"
                                        >
                                            <span className="font-semibold text-[#3c3234]">
                                                {price} {title}
                                            </span>

                                            <span className="text-[#bd5b6d]">
                                                {value} worth
                                            </span>
                                        </div>
                                    ),
                                )}
                            </div>

                            {/* Buttons */}
                            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                                <Button
                                    className="h-11 w-full gap-2 rounded-[5px] bg-[#d36073] px-5 text-[12px] font-medium text-white shadow-[0_8px_20px_rgba(198,86,107,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#c55268] hover:shadow-[0_12px_25px_rgba(198,86,107,0.25)] sm:w-auto"
                                >
                                    Choose Your Mystery Box
                                    <ArrowRight
                                        size={16}
                                        strokeWidth={1.8}
                                    />
                                </Button>

                                <Button
                                    variant="secondary"
                                    className="h-11 w-full rounded-[5px] border border-[#ddb5bd] bg-white/60 px-5 text-[12px] font-medium text-[#c25c6d] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white sm:w-auto"
                                >
                                    See What's Inside
                                </Button>
                            </div>

                            {/* Limited message */}
                            <div className="mt-4 flex items-center gap-2">
                                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#d26073]" />

                                <p className="text-[9px] font-medium uppercase tracking-[0.14em] text-[#9a5966]">
                                    Limited Mystery Boxes available
                                </p>
                            </div>
                        </div>

                        {/* RIGHT PRICE GRID */}
                        <div
                            className={`grid grid-cols-12 gap-2.5 transition-all delay-200 duration-1000 ease-out sm:gap-3 ${isVisible
                                    ? 'translate-x-0 opacity-100'
                                    : 'translate-x-8 opacity-0'
                                }`}
                        >
                            {boxes.map(
                                (
                                    { price, value, title, note },
                                    index,
                                ) => {
                                    const mobileClass =
                                        index === 0
                                            ? 'col-span-12 min-h-[145px]'
                                            : 'col-span-6 min-h-[140px]'

                                    return (
                                        <div
                                            key={price}
                                            className={`group relative overflow-hidden rounded-[1.25rem] border border-[#ead7dc] bg-white/80 p-4 shadow-[0_10px_30px_rgba(78,44,53,0.05)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#ddb4bd] hover:bg-white hover:shadow-[0_16px_35px_rgba(78,44,53,0.09)] sm:p-5 lg:col-span-4 lg:min-h-[165px] ${index === 0
                                                    ? 'lg:col-span-8'
                                                    : ''
                                                } ${mobileClass}`}
                                        >
                                            {/* Number */}
                                            <span className="absolute right-3 top-3 text-[9px] font-semibold tracking-[0.12em] text-[#dca3ad]">
                                                {String(index + 1).padStart(
                                                    2,
                                                    '0',
                                                )}
                                            </span>

                                            {/* Decorative sparkle */}
                                            <Sparkles
                                                size={15}
                                                strokeWidth={1.3}
                                                className="absolute bottom-4 right-4 text-[#efd1d6] transition-all duration-500 group-hover:rotate-12 group-hover:text-[#d88997]"
                                            />

                                            {/* Price */}
                                            <div className="flex items-start justify-between gap-2">
                                                <div>
                                                    <p className="font-['Playfair_Display'] text-[34px] leading-none text-[#2d2729] sm:text-4xl">
                                                        {price}
                                                    </p>

                                                    <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#c25c6e]">
                                                        {title}
                                                    </p>
                                                </div>

                                                <span className="rounded-full bg-[#f9e6ea] px-2 py-1 text-[9px] font-semibold text-[#b95769]">
                                                    {value}
                                                </span>
                                            </div>

                                            {/* Value */}
                                            <p className="mt-4 text-[11px] font-semibold text-[#c05b6c]">
                                                {value} worth
                                            </p>

                                            {/* Note */}
                                            <p className="mt-1.5 max-w-[210px] text-[10px] leading-5 text-[#7b6c70]">
                                                {note}
                                            </p>

                                            {/* Hover accent */}
                                            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#d36073] transition-all duration-500 group-hover:w-full" />

                                            {/* Arrow */}
                                            <div className="absolute bottom-3 right-3 flex h-6 w-6 items-center justify-center rounded-full border border-[#ebd1d7] text-[#cf6576] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100">
                                                <ArrowUpRight
                                                    size={11}
                                                    strokeWidth={1.7}
                                                />
                                            </div>
                                        </div>
                                    )
                                },
                            )}
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    )
}