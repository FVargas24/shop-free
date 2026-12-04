import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';

interface PromoBannerProps {
    eyebrow?: string;
    title?: string;
    subtitle?: string;
    ctaText?: string;
    imageUrl?: string;
    pill1?: string;
    pill2?: string;
    pill3?: string;
    pill4?: string;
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

export function PromoBanner({
    eyebrow,
    title,
    subtitle,
    ctaText,
    imageUrl,
    pill1,
    pill2,
    pill3,
    pill4,
    hideText = false,
    imageFit = 'cover',
    imagePosition = 'center',
    accentHex,
    isPreview = false,
}: PromoBannerProps) {
    const pills = [
        pill1 || 'Novedades',
        pill2 || 'Favoritos',
        pill3 || 'Esenciales',
        pill4 || 'Ofertas',
    ];

    const [activeCollection, setActiveCollection] = useState(0);
    const isContain = imageFit === 'contain';
    const posClass = POSITION_CLASSES[imagePosition] || 'object-center';
    const showTextOverlay = !(hideText && imageUrl);

    const handleStep = (delta: number) => {
        setActiveCollection((prev) => (prev + delta + pills.length) % pills.length);
    };

    return (
        <section id="promo" className="relative w-full overflow-hidden bg-zinc-900 text-white">
            <div className="relative w-full min-h-[340px] sm:min-h-[380px] md:aspect-[16/6] md:max-h-[520px] flex flex-col justify-between">
                {imageUrl ? (
                    <>
                        {isContain && (
                            <img
                                src={imageUrl}
                                alt=""
                                aria-hidden="true"
                                className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-45"
                            />
                        )}
                        <img
                            src={imageUrl}
                            alt={title || 'Colección'}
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
                            background: `linear-gradient(120deg, #18181b 0%, #27272a 55%, ${accentHex}66 100%)`,
                        }}
                    />
                )}

                {showTextOverlay ? (
                    <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 pt-10 pb-6 flex-1 flex items-center">
                        <div className="max-w-md space-y-3">
                            <span className="text-xs font-medium text-white/80 tracking-wide block">
                                {eyebrow || pills[activeCollection]}
                            </span>
                            <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight uppercase">
                                {activeCollection === 0 ? title || 'NUEVA TEMPORADA' : pills[activeCollection]}
                            </h3>
                            {subtitle && (
                                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                                    {subtitle}
                                </p>
                            )}
                            {ctaText && (
                                <div className="pt-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (!isPreview) {
                                                document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                                            }
                                        }}
                                        className="px-7 py-2 rounded-full border border-white/80 text-xs font-semibold text-white hover:bg-white hover:text-zinc-900 transition-colors"
                                    >
                                        {ctaText}
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    <div className="flex-1" />
                )}

                <div className="relative z-10 w-full bg-white/15 backdrop-blur-md py-4 px-4">
                    <div className="max-w-5xl mx-auto flex items-center justify-center gap-3 sm:gap-5">
                        <button
                            type="button"
                            onClick={() => handleStep(-1)}
                            className="h-9 w-9 rounded-full bg-white text-zinc-800 flex items-center justify-center hover:scale-105 transition-transform shrink-0"
                            aria-label="Anterior"
                        >
                            <ArrowLeft className="h-4 w-4" />
                        </button>

                        <div className="flex items-center gap-2.5 sm:gap-4 overflow-x-auto scrollbar-none py-1">
                            {pills.map((label, idx) => {
                                const isActive = activeCollection === idx;
                                return (
                                    <button
                                        key={`${label}-${idx}`}
                                        type="button"
                                        onClick={() => setActiveCollection(idx)}
                                        className={`h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-white text-zinc-900 text-[10px] font-bold flex items-center justify-center text-center px-1 transition-all shrink-0 ${
                                            isActive ? 'ring-2 scale-105' : 'opacity-85 hover:opacity-100'
                                        }`}
                                        style={isActive ? { boxShadow: `0 0 0 2px ${accentHex}` } : undefined}
                                    >
                                        {label}
                                    </button>
                                );
                            })}
                        </div>

                        <button
                            type="button"
                            onClick={() => handleStep(1)}
                            className="h-9 w-9 rounded-full text-white flex items-center justify-center hover:scale-105 transition-transform shrink-0"
                            style={{ backgroundColor: accentHex }}
                            aria-label="Siguiente"
                        >
                            <ArrowRight className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
