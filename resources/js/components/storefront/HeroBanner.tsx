import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';

interface HeroBannerProps {
    badge?: string;
    title?: string;
    subtitle?: string;
    ctaText?: string;
    imageUrl?: string;
    slide2Title?: string;
    slide2Subtitle?: string;
    slide2ImageUrl?: string;
    hideText?: boolean;
    imageFit?: 'cover' | 'contain';
    imagePosition?: 'center' | 'top' | 'bottom';
    accentHex: string;
    isPreview?: boolean;
}

const POSITION_CLASSES: Record<'center' | 'top' | 'bottom', string> = {
    center: 'object-center',
    top: 'object-top',
    bottom: 'object-bottom',
};

export function HeroBanner({
    badge,
    title,
    subtitle,
    ctaText,
    imageUrl,
    slide2Title,
    slide2Subtitle,
    slide2ImageUrl,
    hideText = false,
    imageFit = 'cover',
    imagePosition = 'center',
    accentHex,
    isPreview = false,
}: HeroBannerProps) {
    const slides = [
        {
            badge: badge || 'Nueva Colección',
            title: title || 'Diseño simple para tu día a día',
            subtitle: subtitle || 'Encuentra productos únicos, funcionales y con el mejor estilo.',
            imageUrl: imageUrl || '',
        },
        ...(slide2Title || slide2ImageUrl
            ? [
                  {
                      badge: 'Destacados',
                      title: slide2Title || 'Productos Destacados',
                      subtitle: slide2Subtitle || 'Calidad y estilo pensados para cada momento.',
                      imageUrl: slide2ImageUrl || '',
                  },
              ]
            : []),
    ];

    const [activeSlide, setActiveSlide] = useState(0);
    const current = slides[activeSlide] || slides[0];
    const isContain = imageFit === 'contain';
    const posClass = POSITION_CLASSES[imagePosition] || 'object-center';
    const showTextOverlay = !(hideText && current.imageUrl);

    const scrollToCatalog = () => {
        if (isPreview) return;
        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="relative w-full overflow-hidden bg-zinc-950 text-white">
            <div className="relative w-full min-h-[340px] sm:min-h-[420px] md:aspect-[16/7] md:max-h-[600px] flex items-center">
                {current.imageUrl ? (
                    <>
                        {isContain && (
                            <img
                                src={current.imageUrl}
                                alt=""
                                aria-hidden="true"
                                className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-45"
                            />
                        )}
                        <img
                            src={current.imageUrl}
                            alt={current.title}
                            className={`absolute inset-0 w-full h-full ${
                                isContain ? 'object-contain' : `object-cover ${posClass}`
                            }`}
                        />
                        {showTextOverlay && (
                            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
                        )}
                    </>
                ) : (
                    <div
                        className="absolute inset-0"
                        style={{
                            background: `radial-gradient(circle at 75% 35%, ${accentHex}40 0%, #09090b 65%)`,
                        }}
                    />
                )}

                {showTextOverlay && (
                    <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 py-12">
                        <div className="max-w-xl space-y-4">
                            {current.badge && (
                                <span
                                    className="inline-block text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full text-white"
                                    style={{ backgroundColor: accentHex }}
                                >
                                    {current.badge}
                                </span>
                            )}

                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.1]">
                                {current.title}
                            </h2>

                            {current.subtitle && (
                                <p className="text-xs sm:text-sm md:text-base text-zinc-200 max-w-md leading-relaxed">
                                    {current.subtitle}
                                </p>
                            )}

                            {ctaText && (
                                <div className="pt-2">
                                    <Button
                                        type="button"
                                        onClick={scrollToCatalog}
                                        className="rounded-full px-7 h-10 text-xs font-bold text-white gap-2 hover:opacity-90"
                                        style={{ backgroundColor: accentHex }}
                                    >
                                        <span>{ctaText}</span>
                                        <ArrowRight className="h-3.5 w-3.5" />
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {slides.length > 1 && (
                    <div className="absolute bottom-5 inset-x-0 z-10 flex items-center justify-center gap-2">
                        {slides.map((_, index) => (
                            <button
                                key={index}
                                type="button"
                                onClick={() => setActiveSlide(index)}
                                aria-label={`Slide ${index + 1}`}
                                className={`h-2 rounded-full transition-all ${
                                    activeSlide === index ? 'w-5' : 'w-2 bg-white/60 hover:bg-white'
                                }`}
                                style={activeSlide === index ? { backgroundColor: accentHex } : undefined}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
