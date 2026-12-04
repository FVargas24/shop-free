import { Link } from '@inertiajs/react';
import { ChevronRight, Sparkles } from 'lucide-react';

interface AnnouncementBarProps {
    text?: string;
    ctaText?: string;
    accentHex: string;
    isPreview?: boolean;
}

export function AnnouncementBar({ text, ctaText, accentHex, isPreview = false }: AnnouncementBarProps) {
    return (
        <div
            className="text-white text-xs py-2 px-4 relative z-40"
            style={{ backgroundColor: accentHex }}
        >
            <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
                <p className="font-medium tracking-wide text-center sm:text-left flex-1 min-w-0 truncate">
                    {text || 'Envíos a todo el país • Atención directa por WhatsApp'}
                </p>

                <div className="flex items-center gap-3 shrink-0 mx-auto sm:mx-0">
                    {ctaText && (
                        <a
                            href="#catalog"
                            onClick={(e) => {
                                if (isPreview) e.preventDefault();
                            }}
                            className="inline-flex items-center gap-1 font-semibold underline underline-offset-4 hover:opacity-90"
                        >
                            {ctaText}
                            <ChevronRight className="h-3 w-3" />
                        </a>
                    )}
                    {!isPreview && (
                        <Link
                            href="/register"
                            className="hidden md:inline-flex items-center gap-1 py-0.5 px-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-semibold text-[11px] transition-colors"
                        >
                            <Sparkles className="h-3 w-3" />
                            <span>Crea tu tienda</span>
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}
