import { ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';

interface HeroBannerProps {
    badge?: string;
    title?: string;
    subtitle?: string;
    ctaText?: string;
    imageUrl?: string;
    accentHex: string;
    isPreview?: boolean;
}

export function HeroBanner({
    badge,
    title,
    subtitle,
    ctaText,
    imageUrl,
    accentHex,
    isPreview = false,
}: HeroBannerProps) {
    const scrollToCatalog = () => {
        if (isPreview) return;
        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="max-w-6xl mx-auto px-4 md:px-6 pt-6">
            <div className="relative overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-border/60">
                <div className={`grid ${imageUrl ? 'md:grid-cols-2' : 'grid-cols-1'} items-center`}>
                    <div className="p-7 sm:p-10 md:p-12 space-y-4">
                        {badge && (
                            <span
                                className="inline-block text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full text-white"
                                style={{ backgroundColor: accentHex }}
                            >
                                {badge}
                            </span>
                        )}

                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-foreground leading-[1.15]">
                            {title || 'Diseño simple para tu día a día'}
                        </h2>

                        {subtitle && (
                            <p className="text-xs sm:text-sm text-muted-foreground max-w-md leading-relaxed">
                                {subtitle}
                            </p>
                        )}

                        {ctaText && (
                            <div className="pt-1">
                                <Button
                                    type="button"
                                    onClick={scrollToCatalog}
                                    className="rounded-full px-6 h-10 text-xs font-bold text-white gap-2 shadow-none hover:opacity-90"
                                    style={{ backgroundColor: accentHex }}
                                >
                                    <span>{ctaText}</span>
                                    <ArrowRight className="h-3.5 w-3.5" />
                                </Button>
                            </div>
                        )}
                    </div>

                    {imageUrl && (
                        <div className="h-56 sm:h-72 md:h-80 w-full bg-zinc-200/60 dark:bg-zinc-800 overflow-hidden">
                            <img
                                src={imageUrl}
                                alt={title || 'Banner principal'}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
