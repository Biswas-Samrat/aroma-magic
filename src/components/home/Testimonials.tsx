import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { testimonials } from '../../data/testimonials'
import { Container } from '../common/Container'
import { SectionHeading } from '../common/SectionHeading'

const AUTO_PLAY_INTERVAL = 4500

export function Testimonials() {
    const [activeIndex, setActiveIndex] = useState(0)
    const [isPaused, setIsPaused] = useState(false)
    const [isAnimating, setIsAnimating] = useState(false)

    const totalReviews = testimonials.length

    const changeReview = (nextIndex: number) => {
        if (isAnimating || totalReviews <= 1) return

        setIsAnimating(true)

        setTimeout(() => {
            setActiveIndex(
                (nextIndex + totalReviews) % totalReviews,
            )

            setTimeout(() => {
                setIsAnimating(false)
            }, 80)
        }, 220)
    }

    const nextReview = () => {
        changeReview(activeIndex + 1)
    }

    const previousReview = () => {
        changeReview(activeIndex - 1)
    }

    const goToReview = (index: number) => {
        if (index === activeIndex || isAnimating) return
        changeReview(index)
    }

    useEffect(() => {
        if (isPaused || totalReviews <= 1) return

        const interval = window.setInterval(() => {
            setActiveIndex((current) => (current + 1) % totalReviews)
        }, AUTO_PLAY_INTERVAL)

        return () => window.clearInterval(interval)
    }, [isPaused, totalReviews])

    if (!testimonials.length) {
        return null
    }

    const testimonial = testimonials[activeIndex]

    return (
        <section className="relative overflow-hidden bg-[#fff9f7] py-14 sm:py-16 md:py-20 lg:py-24">
            {/* Soft background decoration */}
            <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-[#f8e0e6]/45 blur-3xl" />

            <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#f8e7eb]/55 blur-3xl" />

            <Container>
                <SectionHeading
                    eyebrow="Customer reviews"
                    title="Loved by Aroma Magic Customers"
                    subtitle="100% recommended on Facebook"
                    align="center"
                />

                {/* Carousel */}
                <div
                    className="relative mx-auto mt-9 max-w-4xl"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    {/* Main review card */}
                    <div className="relative overflow-hidden rounded-[2rem] border border-[#ecd7dc] bg-gradient-to-br from-[#fffdfd] via-white to-[#fdf0f3] p-4 shadow-[0_22px_60px_rgba(75,45,54,0.07)] sm:p-6 md:p-8 lg:p-10">
                        {/* Decorative quote */}
                        <div className="pointer-events-none absolute -right-4 -top-5 opacity-[0.07]">
                            <Quote
                                size={150}
                                strokeWidth={1}
                                className="text-[#c85d70]"
                            />
                        </div>

                        {/* Decorative circle */}
                        <div className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full border border-[#e8c6ce]" />

                        <div className="relative z-10">
                            {/* Top row */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-1 text-[#d7a0aa]">
                                    {Array.from({ length: 5 }).map(
                                        (_, index) => (
                                            <Star
                                                key={`${testimonial.name}-${index}`}
                                                size={17}
                                                fill="currentColor"
                                                strokeWidth={1}
                                            />
                                        ),
                                    )}
                                </div>

                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f8e7eb] text-[#c76173]">
                                    <Quote
                                        size={16}
                                        strokeWidth={1.5}
                                    />
                                </div>
                            </div>

                            {/* Review content */}
                            <div
                                key={`${testimonial.name}-${activeIndex}`}
                                className={`mt-7 transition-all duration-300 ease-out ${isAnimating
                                        ? 'translate-y-2 opacity-0'
                                        : 'translate-y-0 opacity-100'
                                    }`}
                            >
                                <p className="mx-auto max-w-3xl font-['Playfair_Display'] text-[22px] leading-[1.55] text-[#3b3033] sm:text-2xl md:text-3xl lg:text-[32px] lg:leading-[1.45]">
                                    “{testimonial.quote}”
                                </p>

                                {/* Customer */}
                                <div className="mt-7 flex items-center gap-3 border-t border-[#f0dfe3] pt-5">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f6dfe5] font-['Playfair_Display'] text-lg text-[#bd5a6c]">
                                        {testimonial.name
                                            .charAt(0)
                                            .toUpperCase()}
                                    </div>

                                    <div>
                                        <p className="font-semibold text-[#2b2526]">
                                            {testimonial.name}
                                        </p>

                                        <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#b45a6b]">
                                            Facebook customer
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Navigation */}
                    {totalReviews > 1 && (
                        <>
                            {/* Previous */}
                            <button
                                type="button"
                                onClick={previousReview}
                                aria-label="Previous review"
                                className="absolute left-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#e8d0d6] bg-white/90 text-[#b95b6c] shadow-[0_8px_20px_rgba(70,42,50,0.08)] backdrop-blur-sm transition-all duration-300 hover:-translate-x-0.5 hover:bg-[#f9e7eb] hover:shadow-[0_10px_24px_rgba(70,42,50,0.12)] sm:-left-5 sm:h-11 sm:w-11"
                            >
                                <ChevronLeft
                                    size={18}
                                    strokeWidth={1.7}
                                />
                            </button>

                            {/* Next */}
                            <button
                                type="button"
                                onClick={nextReview}
                                aria-label="Next review"
                                className="absolute right-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#e8d0d6] bg-white/90 text-[#b95b6c] shadow-[0_8px_20px_rgba(70,42,50,0.08)] backdrop-blur-sm transition-all duration-300 hover:translate-x-0.5 hover:bg-[#f9e7eb] hover:shadow-[0_10px_24px_rgba(70,42,50,0.12)] sm:-right-5 sm:h-11 sm:w-11"
                            >
                                <ChevronRight
                                    size={18}
                                    strokeWidth={1.7}
                                />
                            </button>
                        </>
                    )}

                    {/* Bottom controls */}
                    {totalReviews > 1 && (
                        <div className="mt-6 flex items-center justify-center gap-2">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    type="button"
                                    onClick={() => goToReview(index)}
                                    aria-label={`Go to review ${index + 1}`}
                                    className="group flex h-5 items-center"
                                >
                                    <span
                                        className={`block rounded-full transition-all duration-500 ${activeIndex === index
                                                ? 'h-1.5 w-8 bg-[#c85f72]'
                                                : 'h-1.5 w-1.5 bg-[#dfb6bf] group-hover:w-4 group-hover:bg-[#d18a98]'
                                            }`}
                                    />
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Auto-play indicator */}
                    <div className="mt-3 flex items-center justify-center gap-2">
                        <span
                            className={`h-1.5 w-1.5 rounded-full ${isPaused
                                    ? 'bg-[#d7a1ab]'
                                    : 'animate-pulse bg-[#c85f72]'
                                }`}
                        />

                        <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-[#9a7b81]">
                            {isPaused
                                ? 'Carousel paused'
                                : 'More customer stories'}
                        </p>
                    </div>
                </div>
            </Container>
        </section>
    )
}