import { useMemo, useState } from 'react'
import { AboutSection } from './components/home/AboutSection'
import { AnnouncementBar } from './components/home/AnnouncementBar'
import { CategorySection } from './components/home/CategorySection'
import { FinalCTA } from './components/home/FinalCTA'
import { FragranceSection } from './components/home/FragranceSection'
import { GiftSection } from './components/home/GiftSection'
import { Hero } from './components/home/Hero'
import { MysteryBoxes } from './components/home/MysteryBoxes'
import { ProductSection } from './components/home/ProductSection'
import { Testimonials } from './components/home/Testimonials'
import { TrustHighlights } from './components/home/TrustHighlights'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { MiniCart } from './components/layout/MiniCart'
import type { Product } from './data/products'

function App() {
  const [basket, setBasket] = useState<Product[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  const addToBasket = (product: Product) => {
    setBasket((current) => [...current, product])
    setIsCartOpen(true)
  }

  const itemCount = useMemo(() => basket.length, [basket])

  return (
    <div className="min-h-screen bg-[#fff9f7] text-[#2b2526]">
      <AnnouncementBar />
      <Header itemCount={itemCount} onToggleCart={() => setIsCartOpen((open) => !open)} />
      <main className="overflow-x-hidden">
        <Hero />
        <TrustHighlights />
        <CategorySection />
        <ProductSection onAddToBasket={addToBasket} />
        <FragranceSection />
        <MysteryBoxes />
        <GiftSection />
        <AboutSection />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
      <MiniCart items={basket} open={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  )
}

export default App
