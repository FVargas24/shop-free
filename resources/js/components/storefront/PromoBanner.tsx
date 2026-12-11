import { ArrowRight } from 'lucide-react';

interface PromoBannerProps {
    eyebrow?: string;
    title?: string;
    subtitle?: string;
    ctaText?: string;
    imageUrl?: string;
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
    hideText = false,
    imageFit = 'cover',
    imagePosition = 'center',
    accentHex,
    isPreview = false,
}: PromoBannerProps) {
    const isContain = imageFit === 'contain';
    const posClass = POSITION_CLASSES[imagePosition] || 'object-center';
    const showTextOverlay = !hideText;

    return (
        <section id="promo" className="w-full px-3 sm:px-6 py-4">
            <div className="relative max-w-7xl mx-auto rounded-3xl overflow-hidden bg-zinc-900 text-white shadow-md">
                <div className="relative w-full min-h-[240px] sm:min-h-[280px] md:min-h-[300px] flex items-center">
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
                                alt={title || 'Promoción'}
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
                                background: `linear-gradient(120deg, #18181b 0%, #27272a 55%, ${accentHex}66 100%)`,
                            }}
                        />
                    )}

                    {showTextOverlay && (
                        <div className="relative z-10 w-full px-6 md:px-12 py-10">
                            <div className="max-w-md space-y-3">
                                {eyebrow && (
                                    <span className="text-xs font-semibold uppercase tracking-widest text-white/80 block">
                                        {eyebrow}
                                    </span>
                                )}
                                <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight uppercase">
                                    {title || 'NUEVA TEMPORADA'}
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
                                            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold text-white shadow-sm hover:opacity-90 transition-opacity"
                                            style={{ backgroundColor: accentHex }}
                                        >
                                            <span>{ctaText}</span>
                                            <ArrowRight className="h-3.5 w-3.5" />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
