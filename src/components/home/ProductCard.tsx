import { ArrowRight, ShoppingBag, Sparkles } from 'lucide-react'
import type { Product } from '../../data/products'

type ProductCardProps = {
    product: Product
    onAddToBasket: (product: Product) => void
    featured?: boolean
}

export function ProductCard({
    product,
    onAddToBasket,
    featured = false,
}: ProductCardProps) {
    return (
        <article
            className={`
                group relative flex h-full flex-col overflow-hidden
                rounded-[1.35rem]
                border border-[#ecd7dc]
                bg-white
                shadow-[0_10px_30px_rgba(82,45,55,0.055)]
                transition-all duration-500
                hover:-translate-y-1
                hover:border-[#dfbcc5]
                hover:shadow-[0_18px_40px_rgba(82,45,55,0.10)]
                sm:rounded-[1.5rem]
                ${featured ? 'sm:shadow-[0_16px_40px_rgba(82,45,55,0.08)]' : ''}
            `}
        >
            {/* Product image */}
            <div
                className={`
                    relative overflow-hidden
                    bg-[#f9e8ec]
                    ${featured ? 'h-[250px] sm:h-[330px]' : 'h-[190px] sm:h-[270px]'}
                `}
            >
                <img
                    src={product.image}
                    alt={product.alt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />

                {/* Soft image overlay */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/10 to-transparent opacity-40" />

                {/* Badge */}
                {product.badge && (
                    <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-white/70 bg-white/90 px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#b95769] shadow-sm backdrop-blur-sm sm:left-4 sm:top-4">
                        <Sparkles size={11} />
                        {product.badge}
                    </div>
                )}

                {/* Category */}
                <div className="absolute bottom-3 left-3 rounded-full bg-white/85 px-2.5 py-1 text-[9px] font-medium text-[#765d63] shadow-sm backdrop-blur-sm sm:bottom-4 sm:left-4">
                    {product.category}
                </div>

                {/* Floating bag button */}
                <button
                    type="button"
                    onClick={() => onAddToBasket(product)}
                    aria-label={`Add ${product.name} to basket`}
                    className="absolute bottom-3 right-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-[#d26073] text-white opacity-0 shadow-[0_8px_20px_rgba(194,83,103,0.28)] transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-[#c45167] sm:bottom-4 sm:right-4"
                >
                    <ShoppingBag
                        size={15}
                        strokeWidth={1.7}
                    />
                </button>
            </div>

            {/* Product information */}
            <div
                className={`
                    flex flex-1 flex-col
                    ${featured ? 'p-4 sm:p-5' : 'p-3.5 sm:p-5'}
                `}
            >
                <div className="flex flex-1 flex-col">
                    <h3
                        className={`
                            font-['Playfair_Display']
                            leading-tight
                            text-[#2d2729]
                            ${featured ? 'text-[22px] sm:text-2xl' : 'text-[18px] sm:text-xl'}
                        `}
                    >
                        {product.name}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-[11px] leading-5 text-[#78696d] sm:text-xs sm:leading-6">
                        {product.descriptor}
                    </p>
                </div>

                {/* Bottom row */}
                <div className="mt-4 flex items-end justify-between gap-2 border-t border-[#f1e2e5] pt-3.5">
                    <div>
                        <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#b95a6b]">
                            From
                        </p>

                        <p className="mt-0.5 font-['Playfair_Display'] text-xl text-[#2d2729] sm:text-2xl">
                            {product.price}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => onAddToBasket(product)}
                        className="group/button flex items-center gap-1 text-[10px] font-semibold text-[#bb596b] transition-colors hover:text-[#963f52] sm:text-xs"
                    >
                        Add
                        <ArrowRight
                            size={13}
                            className="transition-transform duration-300 group-hover/button:translate-x-1"
                        />
                    </button>
                </div>
            </div>
        </article>
    )
}