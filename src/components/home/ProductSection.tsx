import { ArrowRight, Sparkles } from 'lucide-react'
import { products } from '../../data/products'
import { Container } from '../common/Container'
import { ProductCard } from './ProductCard'

type ProductSectionProps = {
    onAddToBasket: (product: (typeof products)[number]) => void
}

export function ProductSection({
    onAddToBasket,
}: ProductSectionProps) {
    const featuredProducts = products.slice(0, 8)

    return (
        <section
            id="products"
            className="relative overflow-hidden bg-[#fff9fa] py-14 sm:py-16 md:py-20 lg:py-24"
        >
            {/* Soft pink background decoration */}
            <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#f8dce3]/45 blur-3xl" />

            <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#f7e5e9]/60 blur-3xl" />

            <Container>
                {/* Heading */}
                <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-3">
                            <span className="h-px w-8 bg-[#d26173]" />

                            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#bd596b]">
                                Customer favourites
                            </p>
                        </div>

                        <h2 className="mt-4 font-['Playfair_Display'] text-[36px] leading-[1.05] tracking-[-0.02em] text-[#2d2729] sm:text-4xl md:text-5xl">
                            Aroma Magic
                            <span className="block italic text-[#d26073]">
                                Favourites
                            </span>
                        </h2>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-[#706064] sm:text-base">
                            Discover the scents and little treats our
                            customers keep coming back for.
                        </p>
                    </div>

                    {/* Desktop browse link */}
                    <button
                        type="button"
                        className="group hidden items-center gap-2 self-start rounded-full border border-[#e7cbd1] bg-white/70 px-5 py-2.5 text-xs font-semibold text-[#b85769] shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#dca9b3] hover:bg-[#fdf0f3] md:inline-flex"
                    >
                        View all products
                        <ArrowRight
                            size={15}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </button>
                </div>

                {/* Product grid */}
                <div className="relative z-10 mt-8 grid grid-cols-12 gap-3 sm:mt-10 sm:gap-4 lg:gap-5">
                    {featuredProducts.map((product, index) => (
                        <div
                            key={product.id}
                            className={`
                                col-span-6
                                ${index === 0
                                    ? 'col-span-12 sm:col-span-6 lg:col-span-3'
                                    : ''
                                }
                                ${index === 1
                                    ? 'sm:col-span-6 lg:col-span-3'
                                    : ''
                                }
                                lg:col-span-3
                            `}
                        >
                            <ProductCard
                                product={product}
                                onAddToBasket={onAddToBasket}
                                featured={index === 0}
                            />
                        </div>
                    ))}
                </div>

                {/* Mobile browse button */}
                <div className="relative z-10 mt-6 flex justify-center md:hidden">
                    <button
                        type="button"
                        className="group inline-flex items-center gap-2 rounded-full border border-[#e5c6cd] bg-white px-5 py-2.5 text-xs font-semibold text-[#b85769] shadow-sm transition-all duration-300 hover:bg-[#fdf0f3]"
                    >
                        View all products
                        <ArrowRight
                            size={15}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </button>
                </div>

                {/* Bottom reassurance */}
                <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[#99777e] sm:mt-10">
                    <span className="flex items-center gap-1.5">
                        <Sparkles
                            size={13}
                            className="text-[#d06b7b]"
                        />
                        Hand-poured
                    </span>

                    <span className="h-3 w-px bg-[#e5cbd0]" />

                    <span>Beautiful fragrances</span>

                    <span className="h-3 w-px bg-[#e5cbd0]" />

                    <span>Made with care</span>
                </div>
            </Container>
        </section>
    )
}