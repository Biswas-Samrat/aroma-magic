import { ArrowRight, ShoppingBag, X } from 'lucide-react'
import type { Product } from '../../data/products'

type MiniCartProps = {
    items: Product[]
    open: boolean
    onClose: () => void
}

export function MiniCart({ items, open, onClose }: MiniCartProps) {
    const subtotal = items.reduce((sum, item) => {
        const numericValue = Number.parseFloat(item.price.replace(/[^\d.]/g, '')) || 0
        return sum + numericValue
    }, 0)

    return (
        <div
            className={`fixed inset-0 z-[60] bg-[#2b2526]/20 backdrop-blur-[2px] transition-opacity duration-300 ${open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
                }`}
            onClick={onClose}
            aria-hidden={!open}
        >
            <aside
                className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-[#f0dfe3] bg-[#fff9f7] p-5 shadow-[0_25px_80px_rgba(43,37,38,0.12)] transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'
                    }`}
                onClick={(event) => event.stopPropagation()}
            >
                <div className="flex items-center justify-between border-b border-[#f0dfe3] pb-4">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f8e9ec] text-[#a85d6c]">
                            <ShoppingBag size={18} />
                        </div>
                        <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a85d6c]">Basket</p>
                            <h3 className="font-['Playfair_Display'] text-2xl text-[#2b2526]">Your selection</h3>
                        </div>
                    </div>
                    <button
                        type="button"
                        aria-label="Close basket"
                        onClick={onClose}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#efdee2] bg-white text-[#2b2526] transition-colors hover:text-[#a85d6c]"
                    >
                        <X size={18} />
                    </button>
                </div>

                <div className="mt-6 flex-1 space-y-4 overflow-y-auto pb-4">
                    {items.length === 0 ? (
                        <div className="rounded-[1.5rem] border border-dashed border-[#e7d7db] bg-[#fffaf9] p-6 text-center text-sm leading-7 text-[#706568]">
                            Your basket is empty. Explore the fragrance favourites and add something beautiful.
                        </div>
                    ) : (
                        items.map((item) => (
                            <div key={item.id} className="flex gap-3 rounded-[1.3rem] border border-[#f0dfe3] bg-white p-3">
                                <img src={item.image} alt={item.alt} className="h-20 w-20 rounded-xl object-cover" />
                                <div className="flex flex-1 flex-col justify-between">
                                    <div>
                                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a85d6c]">{item.category}</p>
                                        <h4 className="mt-1 font-medium text-[#2b2526]">{item.name}</h4>
                                    </div>
                                    <div className="mt-2 flex items-center justify-between text-sm text-[#43383a]">
                                        <span>{item.price}</span>
                                        <span className="font-semibold">Qty 1</span>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="border-t border-[#f0dfe3] pt-4">
                    <div className="mb-4 flex items-center justify-between text-sm text-[#43383a]">
                        <span>Subtotal</span>
                        <span className="font-semibold text-[#2b2526]">£{subtotal.toFixed(2)}</span>
                    </div>
                    <button
                        type="button"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#a85d6c] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#945962]"
                    >
                        Continue to basket
                        <ArrowRight size={16} />
                    </button>
                </div>
            </aside>
        </div>
    )
}
