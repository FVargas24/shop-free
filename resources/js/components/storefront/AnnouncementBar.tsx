import { ChevronRight } from 'lucide-react';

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
            <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-3 text-center">
                <p className="font-medium tracking-wide truncate">
                    {text || 'Envíos a todo el país • Atención directa por WhatsApp'}
                </p>

                {ctaText && (
                    <a
                        href="#catalog"
                        onClick={(e) => {
                            if (isPreview) e.preventDefault();
                        }}
                        className="inline-flex items-center gap-1 font-semibold underline underline-offset-4 hover:opacity-90 shrink-0"
                    >
                        {ctaText}
                        <ChevronRight className="h-3 w-3" />
                    </a>
                )}
            </div>
        </div>
    );
}
