import { ArrowRight, Sparkles } from 'lucide-react';
import { useState } from 'react';

import { type StorefrontDesign } from '@/components/storefront/types';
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
    variant?: StorefrontDesign['heroVariant'];
    radiusStyle?: StorefrontDesign['radiusStyle'];
    accentHex: string;
    isPreview?: boolean;
}

const POSITION_CLASSES: Record<'center' | 'top' | 'bottom', string> = {
    center: 'object-center',
    top: 'object-top',
    bottom: 'object-bottom',
};

const FRAME_RADIUS: Record<NonNullable<StorefrontDesign['radiusStyle']>, string> = {
    sharp: 'rounded-none',
    soft: 'rounded-2xl',
    pill: 'rounded-3xl',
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
    variant = 'overlay',
    radiusStyle = 'soft',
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
    const frameRadius = FRAME_RADIUS[radiusStyle] || FRAME_RADIUS.soft;
    const showTextOverlay = !hideText;

    const scrollToCatalog = () => {
        if (isPreview) return;
        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    };

    if (variant === 'split') {
        return (
            <section className="w-full py-10 md:py-16 px-4 md:px-8 bg-background">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
                    <div className="space-y-4">
                        {current.badge && (
                            <span
                                className="inline-block text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full text-white"
                                style={{ backgroundColor: accentHex }}
                            >
                                {current.badge}
                            </span>
                        )}

                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.08] text-foreground">
                            {current.title}
                        </h2>

                        {current.subtitle && (
                            <p className="text-sm md:text-base text-muted-foreground max-w-md leading-relaxed">
                                {current.subtitle}
                            </p>
                        )}

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                            {ctaText && (
                                <Button
                                    type="button"
                                    onClick={scrollToCatalog}
                                    className="rounded-full px-7 h-10 text-xs font-bold text-white gap-2 hover:opacity-90"
                                    style={{ backgroundColor: accentHex }}
                                >
                                    <span>{ctaText}</span>
                                    <ArrowRight className="h-3.5 w-3.5" />
                                </Button>
                            )}

                            {slides.length > 1 && (
                                <div className="flex items-center gap-1.5">
                                    {slides.map((_, index) => (
                                        <button
                                            key={index}
                                            type="button"
                                            onClick={() => setActiveSlide(index)}
                                            aria-label={`Slide ${index + 1}`}
                                            className={`h-2 rounded-full transition-all ${
                                                activeSlide === index ? 'w-5' : 'w-2 bg-muted-foreground/30'
                                            }`}
                                            style={activeSlide === index ? { backgroundColor: accentHex } : undefined}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className={`relative aspect-[4/3] w-full overflow-hidden border border-border/70 bg-muted ${frameRadius}`}>
                        {current.imageUrl ? (
                            <img
                                src={current.imageUrl}
                                alt={current.title}
                                className={`w-full h-full ${isContain ? 'object-contain' : `object-cover ${posClass}`}`}
                            />
                        ) : (
                            <div
                                className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center"
                                style={{
                                    background: `radial-gradient(circle at 30% 30%, ${accentHex}28 0%, transparent 65%), linear-gradient(135deg, ${accentHex}14 0%, transparent 100%)`,
                                }}
                            >
                                <div
                                    className="h-14 w-14 rounded-2xl flex items-center justify-center text-white shadow-md"
                                    style={{ backgroundColor: accentHex }}
                                >
                                    <Sparkles className="h-6 w-6" />
                                </div>
                                <p className="text-xs font-medium text-muted-foreground max-w-[220px]">
                                    Sube una foto de portada desde Contenido → Banner Principal
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        );
    }

    if (variant === 'centered') {
        return (
            <section className="w-full py-12 md:py-18 px-4 md:px-8 bg-background border-b border-border/50">
                <div className="max-w-4xl mx-auto text-center space-y-5">
                    {current.badge && (
                        <span
                            className="inline-block text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full text-white"
                            style={{ backgroundColor: accentHex }}
                        >
                            {current.badge}
                        </span>
                    )}

                    <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.08] text-foreground">
                        {current.title}
                    </h2>

                    {current.subtitle && (
                        <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto leading-relaxed">
                            {current.subtitle}
                        </p>
                    )}

                    {ctaText && (
                        <div className="pt-1">
                            <Button
                                type="button"
                                onClick={scrollToCatalog}
                                className="rounded-full px-8 h-10 text-xs font-bold text-white gap-2 hover:opacity-90"
                                style={{ backgroundColor: accentHex }}
                            >
                                <span>{ctaText}</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                            </Button>
                        </div>
                    )}

                    {current.imageUrl && (
                        <div className={`mt-6 aspect-[16/7] w-full overflow-hidden border border-border/60 ${frameRadius}`}>
                            <img
                                src={current.imageUrl}
                                alt={current.title}
                                className={`w-full h-full ${isContain ? 'object-contain' : `object-cover ${posClass}`}`}
                            />
                        </div>
                    )}
                </div>
            </section>
        );
    }

    const heightClass =
        variant === 'compact'
            ? 'min-h-[180px] sm:min-h-[210px] md:min-h-[230px]'
            : 'min-h-[320px] sm:min-h-[400px] md:aspect-[16/7] md:max-h-[540px]';

    const overlayRadius = radiusStyle === 'sharp' ? 'rounded-none' : 'rounded-3xl';

    return (
        <section className="w-full px-3 sm:px-6 pt-5 pb-2">
            <div className={`relative max-w-7xl mx-auto overflow-hidden bg-zinc-950 text-white shadow-lg ${overlayRadius}`}>
                <div className={`relative w-full ${heightClass} flex items-center`}>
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
                                <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />
                            )}
                        </>
                    ) : (
                        <div
                            className="absolute inset-0"
                            style={{
                                background: `radial-gradient(circle at 75% 35%, ${accentHex}45 0%, #09090b 65%)`,
                            }}
                        />
                    )}

                    {showTextOverlay && (
                        <div className="relative z-10 w-full px-6 md:px-12 py-8 sm:py-12">
                            <div className="max-w-xl space-y-3 sm:space-y-4">
                                {current.badge && (
                                    <span
                                        className="inline-block text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full text-white"
                                        style={{ backgroundColor: accentHex }}
                                    >
                                        {current.badge}
                                    </span>
                                )}

                                <h2
                                    className={`${
                                        variant === 'compact'
                                            ? 'text-2xl sm:text-3xl md:text-4xl'
                                            : 'text-3xl sm:text-4xl md:text-5xl'
                                    } font-black tracking-tight leading-[1.1]`}
                                >
                                    {current.title}
                                </h2>

                                {current.subtitle && (
                                    <p className="text-xs sm:text-sm md:text-base text-zinc-200 max-w-md leading-relaxed">
                                        {current.subtitle}
                                    </p>
                                )}

                                {ctaText && (
                                    <div className="pt-1">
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

                    {slides.length > 1 && variant !== 'compact' && (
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
            </div>
        </section>
    );
}
