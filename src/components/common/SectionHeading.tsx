type SectionHeadingProps = {
    eyebrow?: string
    title: string
    subtitle?: string
    align?: 'left' | 'center'
}

export function SectionHeading({ eyebrow, title, subtitle, align = 'left' }: SectionHeadingProps) {
    return (
        <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-xl'}>
            {eyebrow ? (
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#a85d6c]">
                    {eyebrow}
                </p>
            ) : null}
            <h2 className="font-['Playfair_Display'] text-3xl leading-tight text-[#2b2526] md:text-4xl lg:text-5xl">
                {title}
            </h2>
            {subtitle ? <p className="mt-4 text-base leading-7 text-[#706568] md:text-lg">{subtitle}</p> : null}
        </div>
    )
}
