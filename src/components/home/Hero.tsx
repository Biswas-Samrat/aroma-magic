

// import { ArrowRight, Heart, Leaf, Truck, Star } from 'lucide-react'
// import { Button } from '../common/Button'

// export function Hero() {
//     return (
//         <section id="home" className="relative isolate overflow-hidden">
//             {/* =========================================================
//                 MOBILE HERO
//                 Hero image + text overlay
//             ========================================================= */}
//             <div className="relative block min-h-0 md:hidden">
//                 <img
//                     src="/hero/hero for mobile.png"
//                     alt="Aroma Magic home fragrance collection"
//                     className="block h-auto min-h-[680px] w-full object-cover object-top"
//                 />

//                 {/* Mobile text overlay */}
//                 <div className="absolute inset-x-0 top-0 px-5 pt-[450px]">
//                     <div className="w-full">
//                         {/* Eyebrow */}
//                         <div className="mb-4 flex items-center gap-3">
//                             <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#d25f73]">
//                                 HAND-POURED HOME FRAGRANCE
//                             </p>

//                             <span className="h-px w-7 bg-[#df7889]" />

//                             <Heart
//                                 size={13}
//                                 strokeWidth={1.5}
//                                 className="text-[#df7889]"
//                             />
//                         </div>

//                         {/* Heading */}
//                         <h1 className="max-w-[370px] font-['Playfair_Display'] text-[39px] font-normal leading-[0.98] tracking-[-0.025em] text-[#252223]">
//                             Make Your Home
//                             <br />
//                             Feel{' '}
//                             <span className="font-['Playfair_Display'] italic text-[#d85f73]">
//                                 Amazing
//                             </span>
//                         </h1>

//                         {/* Decorative Line */}
//                         <div className="mt-5 h-px w-[78px] bg-[#df6478]" />

//                         {/* Description */}
//                         <p className="mt-4 max-w-[340px] text-[13px] leading-6 text-[#3f393a]">
//                             Beautiful wax melts, room sprays, and gifts — made
//                             to bring a little more magic into your everyday.
//                         </p>

//                         {/* Buttons */}
//                         <div className="mt-5 flex flex-col gap-2.5">
//                             <Button
//                                 className="h-[48px] w-full gap-3 rounded-[4px] bg-[#d76175] px-6 text-[13px] font-medium text-white shadow-none transition-all duration-300 hover:bg-[#c95368]"
//                             >
//                                 Shop Wax Melts
//                                 <ArrowRight size={17} strokeWidth={1.7} />
//                             </Button>

//                             <Button
//                                 variant="secondary"
//                                 className="h-[48px] w-full rounded-[4px] border border-[#df7b8b] bg-white/20 px-6 text-[13px] font-medium text-[#d45f72] shadow-none backdrop-blur-[2px] transition-all duration-300 hover:bg-white/60"
//                             >
//                                 Explore Room Sprays
//                                 <ArrowRight size={17} strokeWidth={1.7} />
//                             </Button>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* =========================================================
//                 DESKTOP HERO
//             ========================================================= */}
//             <img
//                 src="/hero/hero phoro.png"
//                 alt="Aroma Magic home fragrance collection"
//                 className="absolute inset-0 -z-10 hidden h-full w-full object-cover object-center md:block"
//             />

//             <div className="mx-auto hidden min-h-[560px] max-w-[1440px] items-center px-6 py-14 md:flex md:min-h-[620px] md:-translate-y-8 md:px-8 md:py-16 lg:px-12 xl:min-h-[650px]">
//                 <div className="w-full max-w-[620px]">
//                     {/* Eyebrow */}
//                     <div className="mb-5 flex items-center gap-3 sm:mb-6">
//                         <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#d25f73] sm:text-[11px] sm:tracking-[0.28em]">
//                             HAND-POURED HOME FRAGRANCE
//                         </p>

//                         <span className="h-px w-8 bg-[#df7889] sm:w-9" />

//                         <Heart
//                             size={14}
//                             strokeWidth={1.5}
//                             className="text-[#df7889]"
//                         />
//                     </div>

//                     {/* Heading */}
//                     <h1 className="max-w-[600px] font-['Playfair_Display'] text-[43px] font-normal leading-[0.98] tracking-[-0.025em] text-[#252223] sm:text-5xl md:text-6xl lg:text-[64px] xl:text-[68px]">
//                         Make Your Home
//                         <br />
//                         Feel{' '}
//                         <span className="font-['Playfair_Display'] italic text-[#d85f73]">
//                             Amazing
//                         </span>
//                     </h1>

//                     {/* Decorative Line */}
//                     <div className="mt-6 h-px w-[84px] bg-[#df6478] sm:mt-7" />

//                     {/* Description */}
//                     <p className="mt-5 max-w-[440px] text-[14px] leading-7 text-[#3f393a] sm:mt-6 sm:text-[15px] sm:leading-7 md:text-base">
//                         Beautiful wax melts, room sprays, and gifts — made to
//                         bring a little more magic into your everyday.
//                     </p>

//                     {/* Buttons */}
//                     <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:gap-4">
//                         <Button
//                             className="h-[50px] w-full gap-3 rounded-[4px] bg-[#d76175] px-7 text-[14px] font-medium text-white shadow-none transition-all duration-300 hover:bg-[#c95368] sm:w-auto"
//                         >
//                             Shop Wax Melts
//                             <ArrowRight size={18} strokeWidth={1.7} />
//                         </Button>

//                         <Button
//                             variant="secondary"
//                             className="h-[50px] w-full rounded-[4px] border border-[#df7b8b] bg-white/20 px-7 text-[14px] font-medium text-[#d45f72] shadow-none backdrop-blur-[2px] transition-all duration-300 hover:bg-white/60 sm:w-auto"
//                         >
//                             Explore Room Sprays
//                             <ArrowRight size={18} strokeWidth={1.7} />
//                         </Button>
//                     </div>

//                     {/* Benefits */}
//                     <div className="mt-8 hidden items-center sm:flex md:mt-10">
//                         <div className="flex items-center gap-2.5 pr-5">
//                             <Heart
//                                 size={26}
//                                 strokeWidth={1.2}
//                                 className="shrink-0 text-[#e16c7d]"
//                             />

//                             <div>
//                                 <p className="text-[11px] font-medium leading-4 text-[#373132]">
//                                     Hand-Poured
//                                 </p>
//                                 <p className="text-[10px] leading-4 text-[#5b5152]">
//                                     In Small Batches
//                                 </p>
//                             </div>
//                         </div>

//                         <div className="h-9 w-px bg-[#e4bfc5]" />

//                         <div className="flex items-center gap-2.5 px-5">
//                             <Leaf
//                                 size={26}
//                                 strokeWidth={1.2}
//                                 className="shrink-0 text-[#e16c7d]"
//                             />

//                             <div>
//                                 <p className="text-[11px] font-medium leading-4 text-[#373132]">
//                                     Premium Oils
//                                 </p>
//                                 <p className="text-[10px] leading-4 text-[#5b5152]">
//                                     Long Lasting Scents
//                                 </p>
//                             </div>
//                         </div>

//                         <div className="h-9 w-px bg-[#e4bfc5]" />

//                         <div className="flex items-center gap-2.5 px-5">
//                             <Truck
//                                 size={26}
//                                 strokeWidth={1.2}
//                                 className="shrink-0 text-[#e16c7d]"
//                             />

//                             <div>
//                                 <p className="text-[11px] font-medium leading-4 text-[#373132]">
//                                     UK Shipping
//                                 </p>
//                                 <p className="text-[10px] leading-4 text-[#5b5152]">
//                                     Fast & Reliable
//                                 </p>
//                             </div>
//                         </div>

//                         <div className="h-9 w-px bg-[#e4bfc5]" />

//                         <div className="flex items-center gap-2.5 pl-5">
//                             <Star
//                                 size={26}
//                                 strokeWidth={1.2}
//                                 className="shrink-0 text-[#e16c7d]"
//                             />

//                             <div>
//                                 <p className="text-[11px] font-medium leading-4 text-[#373132]">
//                                     Loved by Customers
//                                 </p>
//                                 <p className="text-[10px] leading-4 text-[#5b5152]">
//                                     100% Recommended
//                                 </p>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     )
// }

import { ArrowRight, Heart, Leaf, Truck, Star } from 'lucide-react'
import { Button } from '../common/Button'

export function Hero() {
    return (
        <section id="home" className="relative isolate overflow-hidden">
            {/* =========================================================
                MOBILE HERO
                Hero image + centered text overlay
            ========================================================= */}
            <div className="relative block min-h-0 md:hidden">
                <img
                    src="/hero/hero for mobile.png"
                    alt="Aroma Magic home fragrance collection"
                    className="block h-auto min-h-[680px] w-full object-cover object-top"
                />

                {/* Mobile centered text overlay */}
                <div className="absolute inset-0 flex items-center justify-center px-5 pt-[400px]">
                    <div className="w-full text-center">
                        {/* Eyebrow */}
                        <div className="mb-4 flex items-center justify-center gap-3">
                            <span className="h-px w-7 bg-[#df7889]" />

                            <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#d25f73]">
                                HAND-POURED HOME FRAGRANCE
                            </p>

                            <span className="h-px w-7 bg-[#df7889]" />

                            <Heart
                                size={13}
                                strokeWidth={1.5}
                                className="text-[#df7889]"
                            />
                        </div>

                        {/* Heading */}
                        <h1 className="mx-auto max-w-[370px] font-['Playfair_Display'] text-[39px] font-normal leading-[0.98] tracking-[-0.025em] text-[#252223]">
                            Make Your Home
                            <br />
                            Fell{' '}
                            <span className="font-['Playfair_Display'] italic text-[#d85f73]">
                                Amazing
                            </span>
                        </h1>

                        {/* Decorative Line */}
                        <div className="mx-auto mt-5 h-px w-[78px] bg-[#df6478]" />

                        {/* Description */}
                        <p className="mx-auto mt-4 max-w-[340px] text-[13px] leading-6 text-[#3f393a]">
                            Beautiful wax melts, room sprays, and gifts — made
                            to bring a little more magic into your everyday.
                        </p>

                        {/* Buttons */}
                        <div className="mx-auto mt-5 flex w-full max-w-[340px] flex-col gap-2.5">
                            <Button
                                className="h-[48px] w-full gap-3 rounded-[4px] bg-[#d76175] px-6 text-[13px] font-medium text-white shadow-none transition-all duration-300 hover:bg-[#c95368]"
                            >
                                Shop Wax Melts
                                <ArrowRight size={17} strokeWidth={1.7} />
                            </Button>

                            <Button
                                variant="secondary"
                                className="h-[48px] w-full rounded-[4px] border border-[#df7b8b] bg-white/20 px-6 text-[13px] font-medium text-[#d45f72] shadow-none backdrop-blur-[2px] transition-all duration-300 hover:bg-white/60"
                            >
                                Explore Room Sprays
                                <ArrowRight size={17} strokeWidth={1.7} />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* =========================================================
                DESKTOP HERO
            ========================================================= */}
            <img
                src="/hero/hero phoro.png"
                alt="Aroma Magic home fragrance collection"
                className="absolute inset-0 -z-10 hidden h-full w-full object-cover object-center md:block"
            />

            <div className="mx-auto hidden min-h-[560px] max-w-[1440px] items-center px-6 py-14 md:flex md:min-h-[620px] md:-translate-y-8 md:px-8 md:py-16 lg:px-12 xl:min-h-[650px]">
                <div className="w-full max-w-[620px]">
                    {/* Eyebrow */}
                    <div className="mb-5 flex items-center gap-3 sm:mb-6">
                        <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#d25f73] sm:text-[11px] sm:tracking-[0.28em]">
                            HAND-POURED HOME FRAGRANCE
                        </p>

                        <span className="h-px w-8 bg-[#df7889] sm:w-9" />

                        <Heart
                            size={14}
                            strokeWidth={1.5}
                            className="text-[#df7889]"
                        />
                    </div>

                    {/* Heading */}
                    <h1 className="max-w-[600px] font-['Playfair_Display'] text-[43px] font-normal leading-[0.98] tracking-[-0.025em] text-[#252223] sm:text-5xl md:text-6xl lg:text-[64px] xl:text-[68px]">
                        Make Your Home
                        <br />
                        Fell{' '}
                        <span className="font-['Playfair_Display'] italic text-[#d85f73]">
                            Amazing
                        </span>
                    </h1>

                    {/* Decorative Line */}
                    <div className="mt-6 h-px w-[84px] bg-[#df6478] sm:mt-7" />

                    {/* Description */}
                    <p className="mt-5 max-w-[440px] text-[14px] leading-7 text-[#3f393a] sm:mt-6 sm:text-[15px] sm:leading-7 md:text-base">
                        Beautiful wax melts, room sprays, and gifts — made to
                        bring a little more magic into your everyday.
                    </p>

                    {/* Buttons */}
                    <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:gap-4">
                        <Button
                            className="h-[50px] w-full gap-3 rounded-[4px] bg-[#d76175] px-7 text-[14px] font-medium text-white shadow-none transition-all duration-300 hover:bg-[#c95368] sm:w-auto"
                        >
                            Shop Wax Melts
                            <ArrowRight size={18} strokeWidth={1.7} />
                        </Button>

                        <Button
                            variant="secondary"
                            className="h-[50px] w-full rounded-[4px] border border-[#df7b8b] bg-white/20 px-7 text-[14px] font-medium text-[#d45f72] shadow-none backdrop-blur-[2px] transition-all duration-300 hover:bg-white/60 sm:w-auto"
                        >
                            Explore Room Sprays
                            <ArrowRight size={18} strokeWidth={1.7} />
                        </Button>
                    </div>

                    {/* Benefits */}
                    <div className="mt-8 hidden items-center sm:flex md:mt-10">
                        <div className="flex items-center gap-2.5 pr-5">
                            <Heart
                                size={26}
                                strokeWidth={1.2}
                                className="shrink-0 text-[#e16c7d]"
                            />

                            <div>
                                <p className="text-[11px] font-medium leading-4 text-[#373132]">
                                    Hand-Poured
                                </p>
                                <p className="text-[10px] leading-4 text-[#5b5152]">
                                    In Small Batches
                                </p>
                            </div>
                        </div>

                        <div className="h-9 w-px bg-[#e4bfc5]" />

                        <div className="flex items-center gap-2.5 px-5">
                            <Leaf
                                size={26}
                                strokeWidth={1.2}
                                className="shrink-0 text-[#e16c7d]"
                            />

                            <div>
                                <p className="text-[11px] font-medium leading-4 text-[#373132]">
                                    Premium Oils
                                </p>
                                <p className="text-[10px] leading-4 text-[#5b5152]">
                                    Long Lasting Scents
                                </p>
                            </div>
                        </div>

                        <div className="h-9 w-px bg-[#e4bfc5]" />

                        <div className="flex items-center gap-2.5 px-5">
                            <Truck
                                size={26}
                                strokeWidth={1.2}
                                className="shrink-0 text-[#e16c7d]"
                            />

                            <div>
                                <p className="text-[11px] font-medium leading-4 text-[#373132]">
                                    UK Shipping
                                </p>
                                <p className="text-[10px] leading-4 text-[#5b5152]">
                                    Fast & Reliable
                                </p>
                            </div>
                        </div>

                        <div className="h-9 w-px bg-[#e4bfc5]" />

                        <div className="flex items-center gap-2.5 pl-5">
                            <Star
                                size={26}
                                strokeWidth={1.2}
                                className="shrink-0 text-[#e16c7d]"
                            />

                            <div>
                                <p className="text-[11px] font-medium leading-4 text-[#373132]">
                                    Loved by Customers
                                </p>
                                <p className="text-[10px] leading-4 text-[#5b5152]">
                                    100% Recommended
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}