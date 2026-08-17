import {
    ArrowRight,
    ChevronRight,
    Menu,
    Search,
    ShoppingBag,
    Sparkles,
    X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '../common/Button'

const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Shop', href: '#products' },
    { label: 'Fragrances', href: '#fragrances' },
    { label: 'Mystery Boxes', href: '#mystery-boxes' },
    { label: 'Gifts', href: '#gifts' },
]

type HeaderProps = {
    itemCount: number
    onToggleCart: () => void
}

export function Header({
    itemCount,
    onToggleCart,
}: HeaderProps) {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isOpen, setIsOpen] = useState(false)

    // Header shadow / background on scroll
    useEffect(() => {
        const onScroll = () => {
            setIsScrolled(window.scrollY > 24)
        }

        onScroll()

        window.addEventListener('scroll', onScroll)

        return () => {
            window.removeEventListener('scroll', onScroll)
        }
    }, [])

    // Prevent background scrolling when mobile menu is open
    useEffect(() => {
        if (!isOpen) {
            document.body.style.overflow = ''
            return
        }

        document.body.style.overflow = 'hidden'

        return () => {
            document.body.style.overflow = ''
        }
    }, [isOpen])

    // Close menu with Escape key
    useEffect(() => {
        if (!isOpen) return

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsOpen(false)
            }
        }

        window.addEventListener('keydown', handleKeyDown)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [isOpen])

    const closeMenu = () => {
        setIsOpen(false)
    }

    return (
        <>
            {/* =========================
                HEADER
            ========================== */}
            <header
                className={`
                    sticky top-0 z-50 w-full
                    border-b border-[#efdde2]
                    transition-all duration-300
                    ${isScrolled
                        ? 'bg-[#fff9f7]/92 shadow-[0_8px_30px_rgba(48,34,36,0.07)] backdrop-blur-xl'
                        : 'bg-[#fff9f7]'
                    }
                `}
            >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-[72px] items-center justify-between gap-4 sm:h-20">

                        {/* =========================
                            LOGO
                        ========================== */}
                        <a
                            href="#home"
                            onClick={closeMenu}
                            className="group flex items-center gap-2.5 sm:gap-3"
                        >
                            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e9cbd2] bg-gradient-to-br from-[#f9e8ec] to-white shadow-[0_6px_18px_rgba(155,82,99,0.07)] transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11">
                                <span className="font-['Playfair_Display'] text-xl font-semibold italic text-[#bd596b] sm:text-2xl">
                                    A
                                </span>

                                <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#d26375] text-white">
                                    <Sparkles size={7} />
                                </span>
                            </div>

                            <div className="font-['Playfair_Display'] text-[21px] font-semibold leading-none tracking-[-0.02em] text-[#2b2526] sm:text-2xl">
                                Aroma
                                <span className="ml-1 italic text-[#c45c6e]">
                                    Magic
                                </span>
                            </div>
                        </a>

                        {/* =========================
                            DESKTOP NAVIGATION
                        ========================== */}
                        <nav className="hidden items-center gap-7 lg:flex xl:gap-8">
                            {navItems.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    className="group relative py-2 text-[13px] font-medium text-[#43383a] transition-colors duration-300 hover:text-[#b8586b]"
                                >
                                    {item.label}

                                    <span className="absolute bottom-0 left-1/2 h-px w-0 -translate-x-1/2 bg-[#c85e70] transition-all duration-300 group-hover:w-full" />
                                </a>
                            ))}
                        </nav>

                        {/* =========================
                            RIGHT CONTROLS
                        ========================== */}
                        <div className="flex items-center gap-2 sm:gap-2.5">

                            {/* Search */}
                            <button
                                type="button"
                                aria-label="Search"
                                className="hidden h-10 w-10 items-center justify-center rounded-full border border-[#ecdce0] bg-white text-[#403437] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d8b7bf] hover:bg-[#fdf1f3] hover:text-[#b8586b] sm:flex"
                            >
                                <Search
                                    size={17}
                                    strokeWidth={1.8}
                                />
                            </button>

                            {/* Shopping Bag */}
                            <button
                                type="button"
                                aria-label="Open shopping bag"
                                onClick={onToggleCart}
                                className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#ecdce0] bg-white text-[#403437] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d8b7bf] hover:bg-[#fdf1f3] hover:text-[#b8586b]"
                            >
                                <ShoppingBag
                                    size={17}
                                    strokeWidth={1.8}
                                />

                                {itemCount > 0 && (
                                    <span className="absolute -right-1.5 -top-1.5 flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-[#c85e70] px-1 text-[9px] font-bold text-white shadow-[0_4px_10px_rgba(200,94,112,0.25)]">
                                        {itemCount}
                                    </span>
                                )}
                            </button>

                            {/* Desktop Shop Button */}
                            <div className="hidden lg:block">
                                <Button className="h-10 rounded-full px-5 text-sm">
                                    Shop Now
                                </Button>
                            </div>

                            {/* Mobile Menu Button */}
                            <button
                                type="button"
                                aria-label={
                                    isOpen
                                        ? 'Close navigation menu'
                                        : 'Open navigation menu'
                                }
                                aria-expanded={isOpen}
                                onClick={() =>
                                    setIsOpen((current) => !current)
                                }
                                className={`
                                    flex h-10 w-10 items-center justify-center
                                    rounded-full border
                                    transition-all duration-300
                                    lg:hidden
                                    ${isOpen
                                        ? 'border-[#d7a5af] bg-[#f8e4e9] text-[#b65367]'
                                        : 'border-[#ecdce0] bg-white text-[#403437] hover:border-[#d8b7bf] hover:bg-[#fdf1f3] hover:text-[#b8586b]'
                                    }
                                `}
                            >
                                {isOpen ? (
                                    <X
                                        size={18}
                                        strokeWidth={1.8}
                                    />
                                ) : (
                                    <Menu
                                        size={18}
                                        strokeWidth={1.8}
                                    />
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* =========================
                MOBILE MENU
            ========================== */}
            <div
                className={`
                    fixed inset-0 z-[60] lg:hidden
                    transition-all duration-300
                    ${isOpen
                        ? 'pointer-events-auto visible'
                        : 'pointer-events-none invisible'
                    }
                `}
            >

                {/* =========================
                    BACKDROP
                ========================== */}
                <button
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={closeMenu}
                    className={`
                        absolute inset-0 h-full w-full
                        bg-[#3a252b]/35
                        backdrop-blur-[3px]
                        transition-opacity duration-300
                        ${isOpen
                            ? 'opacity-100'
                            : 'opacity-0'
                        }
                    `}
                />

                {/* =========================
                    MOBILE DRAWER

                    IMPORTANT:
                    65vw = approximately 65%
                    of the mobile screen width.
                ========================== */}
                <aside
                    className={`
                        absolute right-0 top-0 flex h-full
                        w-[65vw]
                        max-w-[390px]
                        min-w-[260px]
                        flex-col
                        border-l border-[#ecd5db]
                        bg-[#fff9fa]
                        shadow-[-20px_0_60px_rgba(55,30,38,0.15)]
                        transition-transform duration-300 ease-out
                        ${isOpen
                            ? 'translate-x-0'
                            : 'translate-x-full'
                        }
                    `}
                    aria-label="Mobile navigation"
                >

                    {/* =========================
                        DRAWER HEADER
                    ========================== */}
                    <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-[#efdee2] px-4 sm:px-5">

                        <a
                            href="#home"
                            onClick={closeMenu}
                            className="flex min-w-0 items-center gap-2"
                        >
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e8cbd1] bg-[#f9e8ec] font-['Playfair_Display'] text-lg font-semibold italic text-[#bd596b]">
                                A
                            </div>

                            <div className="truncate font-['Playfair_Display'] text-lg font-semibold text-[#2b2526] sm:text-xl">
                                Aroma
                                <span className="ml-1 italic text-[#c45c6e]">
                                    Magic
                                </span>
                            </div>
                        </a>

                        <button
                            type="button"
                            aria-label="Close menu"
                            onClick={closeMenu}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#ecdce0] bg-white text-[#4b3b40] transition-all duration-300 hover:bg-[#f8e5e9] hover:text-[#b65367]"
                        >
                            <X size={17} />
                        </button>
                    </div>

                    {/* =========================
                        DRAWER CONTENT
                    ========================== */}
                    <div className="flex flex-1 flex-col overflow-y-auto px-3 py-5 sm:px-5 sm:py-6">

                        {/* Small heading */}
                        <div className="mb-4 flex items-center gap-2">
                            <span className="h-px w-5 bg-[#d26476]" />

                            <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-[#b85769]">
                                Explore Aroma Magic
                            </p>
                        </div>

                        {/* =========================
                            NAVIGATION
                        ========================== */}
                        <nav className="space-y-1.5">
                            {navItems.map((item, index) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    onClick={closeMenu}
                                    className="group flex items-center justify-between rounded-[0.9rem] border border-transparent bg-white/50 px-2.5 py-3 transition-all duration-300 hover:border-[#ecd5db] hover:bg-[#fdf0f3] sm:px-4 sm:py-3.5"
                                >
                                    <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f8e7eb] font-['Playfair_Display'] text-[11px] italic text-[#bd596b] transition-colors duration-300 group-hover:bg-[#eecbd2] sm:h-8 sm:w-8 sm:text-sm">
                                            {String(index + 1).padStart(
                                                2,
                                                '0',
                                            )}
                                        </span>

                                        <span className="truncate text-[13px] font-medium text-[#30292b] transition-colors duration-300 group-hover:text-[#b65367] sm:text-[15px]">
                                            {item.label}
                                        </span>
                                    </div>

                                    <ChevronRight
                                        size={15}
                                        className="shrink-0 text-[#c995a0] transition-transform duration-300 group-hover:translate-x-1"
                                    />
                                </a>
                            ))}
                        </nav>

                        {/* =========================
                            FEATURED CTA
                        ========================== */}
                        <div className="mt-5 overflow-hidden rounded-[1.2rem] border border-[#ecd4da] bg-gradient-to-br from-[#f8e3e8] via-[#fff7f8] to-white p-3.5 sm:mt-7 sm:rounded-[1.5rem] sm:p-5">

                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#c35d70] shadow-sm sm:h-9 sm:w-9">
                                <Sparkles size={14} />
                            </div>

                            <p className="mt-3 text-[8px] font-bold uppercase tracking-[0.18em] text-[#b85769] sm:mt-4 sm:text-[9px]">
                                A little bit of magic
                            </p>

                            <h3 className="mt-1 font-['Playfair_Display'] text-lg leading-tight text-[#2b2526] sm:text-2xl">
                                Find your next favourite scent.
                            </h3>

                            <p className="mt-1.5 text-[10px] leading-5 text-[#756469] sm:mt-2 sm:text-xs sm:leading-6">
                                Explore our hand-poured fragrances and beautiful gifts.
                            </p>

                            <a
                                href="#products"
                                onClick={closeMenu}
                                className="group mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#c65e70] px-3 py-2 text-[10px] font-semibold text-white shadow-[0_8px_20px_rgba(198,94,112,0.22)] transition-all duration-300 hover:bg-[#b75164] sm:mt-4 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs"
                            >
                                Shop favourites

                                <ArrowRight
                                    size={12}
                                    className="transition-transform duration-300 group-hover:translate-x-1 sm:size-[14px]"
                                />
                            </a>
                        </div>

                        {/* =========================
                            BOTTOM INFORMATION
                        ========================== */}
                        <div className="mt-auto pt-5 sm:pt-8">
                            <div className="border-t border-[#efdee2] pt-4 sm:pt-5">
                                <p className="text-[8px] uppercase tracking-[0.15em] text-[#a1848b] sm:text-[10px] sm:tracking-[0.18em]">
                                    Hand-poured in Norwich
                                </p>

                                <p className="mt-1 text-[9px] text-[#8b747a] sm:text-xs">
                                    Beautiful fragrances, made with care.
                                </p>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </>
    )
}