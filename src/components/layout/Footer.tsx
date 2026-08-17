import {
    ArrowUpRight,
    Heart,
    MapPin,
    Sparkles,
} from 'lucide-react'

export function Footer() {
    return (
        <footer className="relative overflow-hidden border-t border-[#efdce1] bg-[#fff8fa]">
            {/* Decorative pink glow */}
            <div className="pointer-events-none absolute -left-32 -top-32 h-72 w-72 rounded-full bg-[#f7dce3]/45 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-40 -right-32 h-80 w-80 rounded-full bg-[#f9e7eb]/60 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-14 lg:px-8">
                <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1fr] lg:gap-12">

                    {/* Brand */}
                    <div className="max-w-sm">
                        <a
                            href="#home"
                            className="group inline-flex items-center gap-3"
                        >
                            <span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-[#e9cbd2] bg-gradient-to-br from-[#f9e8ec] to-white shadow-[0_8px_22px_rgba(155,82,99,0.08)]">
                                <span className="font-['Playfair_Display'] text-2xl font-semibold italic text-[#bd596b]">
                                    A
                                </span>

                                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#d26375] text-white">
                                    <Heart
                                        size={8}
                                        fill="currentColor"
                                    />
                                </span>
                            </span>

                            <span className="font-['Playfair_Display'] text-[26px] font-semibold tracking-[-0.02em] text-[#2b2526]">
                                Aroma
                                <span className="ml-1 italic text-[#c45c6e]">
                                    Magic
                                </span>
                            </span>
                        </a>

                        <p className="mt-5 max-w-xs text-sm leading-7 text-[#716166]">
                            Hand-poured home fragrance, thoughtful gifts and a
                            little bit of magic for everyday moments.
                        </p>

                        {/* Location */}
                        <div className="mt-5 flex items-center gap-2.5 text-xs font-medium text-[#7c656b]">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f7e5e9] text-[#bf5d6e]">
                                <MapPin size={14} />
                            </span>

                            Norwich, United Kingdom
                        </div>

                        {/* Facebook */}
                        <a
                            href="#"
                            className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#b95769] transition-all duration-300 hover:gap-3 hover:text-[#954354]"
                        >
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f7e5e9] text-xs font-bold text-[#b95769]">
                                f
                            </span>

                            Follow Aroma Magic

                            <ArrowUpRight size={13} />
                        </a>
                    </div>

                    {/* Navigation */}
                    <div>
                        <div className="mb-5 flex items-center gap-2">
                            <Sparkles
                                size={13}
                                className="text-[#d06476]"
                            />

                            <h3 className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#b65769]">
                                Explore
                            </h3>
                        </div>

                        <ul className="grid grid-cols-2 gap-x-5 gap-y-3 text-sm md:grid-cols-1">
                            <li>
                                <a
                                    href="#home"
                                    className="group inline-flex items-center gap-1 text-[#493c40] transition-colors hover:text-[#b95769]"
                                >
                                    Home

                                    <ArrowUpRight
                                        size={12}
                                        className="opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                                    />
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#products"
                                    className="group inline-flex items-center gap-1 text-[#493c40] transition-colors hover:text-[#b95769]"
                                >
                                    Wax Melts

                                    <ArrowUpRight
                                        size={12}
                                        className="opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                                    />
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#fragrances"
                                    className="group inline-flex items-center gap-1 text-[#493c40] transition-colors hover:text-[#b95769]"
                                >
                                    Fragrances

                                    <ArrowUpRight
                                        size={12}
                                        className="opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                                    />
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#mystery-boxes"
                                    className="group inline-flex items-center gap-1 text-[#493c40] transition-colors hover:text-[#b95769]"
                                >
                                    Mystery Boxes

                                    <ArrowUpRight
                                        size={12}
                                        className="opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                                    />
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#gifts"
                                    className="group inline-flex items-center gap-1 text-[#493c40] transition-colors hover:text-[#b95769]"
                                >
                                    Gifts

                                    <ArrowUpRight
                                        size={12}
                                        className="opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                                    />
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Customer */}
                    <div>
                        <div className="mb-5 flex items-center gap-2">
                            <Sparkles
                                size={13}
                                className="text-[#d06476]"
                            />

                            <h3 className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#b65769]">
                                Customer
                            </h3>
                        </div>

                        <ul className="grid grid-cols-2 gap-x-5 gap-y-3 text-sm md:grid-cols-1">
                            <li>
                                <a
                                    href="#products"
                                    className="text-[#493c40] transition-colors hover:text-[#b95769]"
                                >
                                    Customer Favourites
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#fragrances"
                                    className="text-[#493c40] transition-colors hover:text-[#b95769]"
                                >
                                    Fragrance Collection
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#mystery-boxes"
                                    className="text-[#493c40] transition-colors hover:text-[#b95769]"
                                >
                                    Mystery Boxes
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#"
                                    className="text-[#493c40] transition-colors hover:text-[#b95769]"
                                >
                                    Reviews
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#"
                                    className="text-[#493c40] transition-colors hover:text-[#b95769]"
                                >
                                    UK Shipping
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#"
                                    className="text-[#493c40] transition-colors hover:text-[#b95769]"
                                >
                                    Facebook
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact CTA */}
                    <div className="rounded-[1.5rem] border border-[#ecd5da] bg-gradient-to-br from-[#f9e8ec] via-[#fffafb] to-white p-5 shadow-[0_12px_30px_rgba(87,46,57,0.045)]">
                        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#b65769]">
                            Have a question?
                        </p>

                        <h3 className="mt-2 font-['Playfair_Display'] text-2xl leading-tight text-[#2b2526]">
                            We’d love to hear from you.
                        </h3>

                        <p className="mt-2 text-xs leading-6 text-[#756368]">
                            Looking for a fragrance, gift idea or something
                            special? Send us a message.
                        </p>

                        <a
                            href="#"
                            className="group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#c65e70] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(191,82,103,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#b95164] hover:shadow-[0_12px_25px_rgba(191,82,103,0.25)]"
                        >
                            Message Aroma Magic

                            <ArrowUpRight
                                size={14}
                                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                        </a>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-10 border-t border-[#eddde1] pt-5">
                    <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
                        <p className="text-[11px] text-[#8b747a]">
                            © 2026 Aroma Magic. All rights reserved.
                        </p>

                        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-[#a0858b]">
                            <span>Hand-poured</span>

                            <span className="h-1 w-1 rounded-full bg-[#d48b98]" />

                            <span>Made with love</span>

                            <Heart
                                size={11}
                                fill="currentColor"
                                className="text-[#d06476]"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}