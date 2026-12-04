import { ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';

interface PromoBannerProps {
    title?: string;
    subtitle?: string;
    ctaText?: string;
    accentHex: string;
    isPreview?: boolean;
}

export function PromoBanner({
    title,
    subtitle,
    ctaText,
    accentHex,
    isPreview = false,
}: PromoBannerProps) {
    return (
        <section className="max-w-6xl mx-auto px-4 md:px-6">
            <div className="rounded-2xl border border-border/70 bg-zinc-50 dark:bg-zinc-900/70 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                        {title || 'Ofertas Especiales'}
                    </h3>
                    {subtitle && (
                        <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
                            {subtitle}
                        </p>
                    )}
                </div>

                {ctaText && (
                    <Button
                        type="button"
                        onClick={() => {
                            if (!isPreview) {
                                document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                            }
                        }}
                        className="rounded-full px-5 h-9 text-xs font-bold text-white gap-1.5 shrink-0"
                        style={{ backgroundColor: accentHex }}
                    >
                        <span>{ctaText}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                )}
            </div>
        </section>
    );
}
