import { Check, Sparkles } from 'lucide-react';

import { type StorefrontPresetId } from '@/components/storefront/types';
import {
    STOREFRONT_TEMPLATES,
    type StorefrontTemplateDefinition,
} from '@/lib/storefront-templates';

interface TemplateGalleryProps {
    activePreset: StorefrontPresetId;
    onSelectTemplate: (templateId: StorefrontPresetId) => void;
}

function TemplateThumbnail({ template }: { template: StorefrontTemplateDefinition }) {
    const { bgHex, surfaceHex, accentHex, layoutType } = template.previewMeta;

    return (
        <div
            className="w-full h-24 rounded-lg border border-black/10 dark:border-white/10 overflow-hidden p-2 flex flex-col justify-between"
            style={{ backgroundColor: bgHex }}
        >
            {/* Cabecera miniatura */}
            {layoutType === 'bio' ? (
                <div className="flex flex-col items-center gap-1 pt-0.5">
                    <div
                        className="h-5 w-5 rounded-full"
                        style={{ backgroundColor: accentHex }}
                    />
                    <div
                        className="h-1.5 w-12 rounded-full opacity-70"
                        style={{ backgroundColor: template.previewMeta.textHex }}
                    />
                </div>
            ) : (
                <div
                    className="flex items-center justify-between rounded-full px-2 py-1 border border-black/10 dark:border-white/10"
                    style={{ backgroundColor: surfaceHex }}
                >
                    <div className="flex items-center gap-1">
                        <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: accentHex }}
                        />
                        <span
                            className="h-1.5 w-8 rounded-full opacity-60"
                            style={{ backgroundColor: template.previewMeta.textHex }}
                        />
                    </div>
                    {layoutType === 'tech' && (
                        <span
                            className="h-2 w-10 rounded-full opacity-25"
                            style={{ backgroundColor: template.previewMeta.textHex }}
                        />
                    )}
                    <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: accentHex }}
                    />
                </div>
            )}

            {/* Cuerpo miniatura */}
            {layoutType === 'menu' ? (
                <div className="space-y-1">
                    {[1, 2].map((row) => (
                        <div
                            key={row}
                            className="flex items-center gap-1.5 p-1 rounded"
                            style={{ backgroundColor: surfaceHex }}
                        >
                            <div
                                className="h-4 w-4 rounded shrink-0 opacity-70"
                                style={{ backgroundColor: accentHex }}
                            />
                            <div className="flex-1 space-y-0.5">
                                <div
                                    className="h-1 w-10 rounded-full opacity-65"
                                    style={{ backgroundColor: template.previewMeta.textHex }}
                                />
                                <div
                                    className="h-1 w-6 rounded-full opacity-30"
                                    style={{ backgroundColor: template.previewMeta.textHex }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="space-y-1.5">
                    {layoutType !== 'bio' && (
                        <div
                            className="h-6 rounded flex items-center justify-between px-1.5"
                            style={{ backgroundColor: surfaceHex }}
                        >
                            <span
                                className="h-1.5 w-10 rounded-full opacity-65"
                                style={{ backgroundColor: template.previewMeta.textHex }}
                            />
                            <span
                                className="h-2.5 w-5 rounded-full"
                                style={{ backgroundColor: accentHex }}
                            />
                        </div>
                    )}
                    <div className="grid grid-cols-3 gap-1">
                        {[1, 2, 3].map((col) => (
                            <div
                                key={col}
                                className="h-5 rounded-sm"
                                style={{ backgroundColor: surfaceHex }}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export function TemplateGallery({ activePreset, onSelectTemplate }: TemplateGalleryProps) {
    return (
        <div className="space-y-4">
            <div className="rounded-xl border border-sky-200/80 dark:border-sky-900/60 bg-sky-50/50 dark:bg-sky-950/20 p-3">
                <p className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-sky-600 shrink-0" />
                    <span>Elige un diseño en 1 clic</span>
                </p>
                <p className="text-[11px] text-muted-foreground mt-0.5 leading-relaxed">
                    Cambia toda la apariencia de tu tienda al instante. Tus productos, logo y WhatsApp se mantienen intactos.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {STOREFRONT_TEMPLATES.map((template) => {
                    const isActive = activePreset === template.id;

                    return (
                        <button
                            key={template.id}
                            type="button"
                            onClick={() => onSelectTemplate(template.id)}
                            className={`w-full text-left rounded-2xl border p-3 transition-all space-y-2.5 ${
                                isActive
                                    ? 'border-primary ring-2 ring-primary/20 bg-primary/5 shadow-xs'
                                    : 'border-border bg-background hover:border-primary/40 hover:bg-muted/30'
                            }`}
                        >
                            <TemplateThumbnail template={template} />

                            <div className="space-y-1">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-xs font-bold text-foreground">
                                        {template.name}
                                    </span>
                                    {isActive ? (
                                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary text-primary-foreground">
                                            <Check className="h-3 w-3" />
                                            En uso
                                        </span>
                                    ) : (
                                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-muted text-muted-foreground">
                                            {template.badge}
                                        </span>
                                    )}
                                </div>

                                <p className="text-[11px] font-medium text-sky-700 dark:text-sky-400">
                                    Ideal para: {template.idealFor}
                                </p>

                                <p className="text-[11px] text-muted-foreground leading-snug">
                                    {template.description}
                                </p>
                            </div>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
