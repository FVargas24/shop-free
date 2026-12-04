import { ArrowDown, ArrowUp, ChevronDown, ChevronRight, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { useState } from 'react';

import { ImageUploadField } from '@/components/personalizar/ImageUploadField';
import {
    createDefaultStorefrontConfig,
    type StorefrontConfig,
    type StorefrontSection,
    type StorefrontSectionType,
} from '@/components/storefront/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface SectionEditorProps {
    config: StorefrontConfig;
    empresaSlug: string;
    nombreEmpresa: string;
    descripcion?: string;
    onChange: (nextConfig: StorefrontConfig) => void;
}

const SECTION_LABELS: Record<StorefrontSectionType, string> = {
    announcement_bar: 'Barra de Anuncios Superior',
    hero_banner: 'Banner Principal (Full-Width)',
    benefits_bar: 'Slogan y 4 Métricas',
    promo_banner: 'Banner de Colección',
    product_catalog: 'Catálogo de Productos',
};

export function SectionEditor({
    config,
    empresaSlug,
    nombreEmpresa,
    descripcion,
    onChange,
}: SectionEditorProps) {
    const [expandedId, setExpandedId] = useState<string | null>('hero');

    const updateSection = (id: string, updater: (section: StorefrontSection) => StorefrontSection) => {
        onChange({
            ...config,
            sections: config.sections.map((sec) => (sec.id === id ? updater(sec) : sec)),
        });
    };

    const moveSection = (index: number, direction: -1 | 1) => {
        const targetIndex = index + direction;
        if (targetIndex < 0 || targetIndex >= config.sections.length) return;
        const next = [...config.sections];
        const [moved] = next.splice(index, 1);
        next.splice(targetIndex, 0, moved);
        onChange({ ...config, sections: next });
    };

    const updateProp = (id: string, key: string, value: string | number | boolean) => {
        updateSection(id, (sec) => ({
            ...sec,
            props: { ...sec.props, [key]: value },
        }));
    };

    const resetToBase = () => {
        onChange(createDefaultStorefrontConfig(nombreEmpresa, descripcion));
    };

    const renderImageFitControls = (section: StorefrontSection) => {
        const props = section.props || {};
        const currentFit = (props.imageFit as string) || 'cover';
        const currentPos = (props.imagePosition as string) || 'center';

        return (
            <div className="space-y-2 pt-1">
                <label className="flex items-center justify-between gap-2 py-1.5 px-2.5 rounded-lg border border-border bg-background cursor-pointer">
                    <span className="text-[11px] font-semibold">Solo imagen (ocultar textos)</span>
                    <input
                        type="checkbox"
                        checked={Boolean(props.hideText)}
                        onChange={(e) => updateProp(section.id, 'hideText', e.target.checked)}
                        className="h-3.5 w-3.5 accent-primary"
                    />
                </label>

                <div className="grid gap-1">
                    <Label className="text-[11px]">Ajuste de imagen</Label>
                    <div className="grid grid-cols-2 gap-1.5">
                        {[
                            { id: 'cover', label: 'Llenar (Cover)' },
                            { id: 'contain', label: 'Completa (Sin recorte)' },
                        ].map((opt) => (
                            <button
                                key={opt.id}
                                type="button"
                                onClick={() => updateProp(section.id, 'imageFit', opt.id)}
                                className={`py-1.5 px-2 rounded-lg border text-[11px] font-semibold ${
                                    currentFit === opt.id
                                        ? 'border-primary bg-primary/10 text-primary'
                                        : 'border-border bg-background'
                                }`}
                            >
                                {opt.label}
                            </button>
                        ))}
                    </div>
                </div>

                {currentFit === 'cover' && (
                    <div className="grid gap-1">
                        <Label className="text-[11px]">Encuadre vertical</Label>
                        <div className="grid grid-cols-3 gap-1.5">
                            {[
                                { id: 'top', label: 'Arriba' },
                                { id: 'center', label: 'Centro' },
                                { id: 'bottom', label: 'Abajo' },
                            ].map((opt) => (
                                <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() => updateProp(section.id, 'imagePosition', opt.id)}
                                    className={`py-1 rounded-lg border text-[11px] font-medium ${
                                        currentPos === opt.id
                                            ? 'border-primary bg-primary/10 text-primary font-semibold'
                                            : 'border-border bg-background'
                                    }`}
                                >
                                    {opt.label}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
                <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Bloques de la Tienda
                    </h3>
                    <p className="text-[11px] text-muted-foreground">
                        Activa, reordena o edita el contenido de cada sección.
                    </p>
                </div>
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={resetToBase}
                    className="h-7 px-2.5 text-[11px] gap-1 rounded-lg shrink-0"
                >
                    <RotateCcw className="h-3 w-3" />
                    Plantilla Base
                </Button>
            </div>

            <div className="space-y-2.5">
                {config.sections.map((section, index) => {
                    const isExpanded = expandedId === section.id;
                    const label = SECTION_LABELS[section.type] || section.type;
                    const props = section.props || {};

                    return (
                        <div
                            key={section.id}
                            className="rounded-xl border border-border bg-background overflow-hidden"
                        >
                            <div className="flex items-center justify-between gap-2 p-2.5">
                                <button
                                    type="button"
                                    onClick={() => setExpandedId(isExpanded ? null : section.id)}
                                    className="flex items-center gap-2 text-left flex-1 min-w-0"
                                >
                                    {isExpanded ? (
                                        <ChevronDown className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                                    ) : (
                                        <ChevronRight className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                                    )}
                                    <span className="text-xs font-semibold truncate text-foreground">
                                        {label}
                                    </span>
                                </button>

                                <div className="flex items-center gap-1 shrink-0">
                                    <button
                                        type="button"
                                        onClick={() => moveSection(index, -1)}
                                        disabled={index === 0}
                                        className="p-1 rounded hover:bg-muted disabled:opacity-30 text-muted-foreground"
                                        title="Subir"
                                    >
                                        <ArrowUp className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => moveSection(index, 1)}
                                        disabled={index === config.sections.length - 1}
                                        className="p-1 rounded hover:bg-muted disabled:opacity-30 text-muted-foreground"
                                        title="Bajar"
                                    >
                                        <ArrowDown className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            updateSection(section.id, (s) => ({ ...s, visible: !s.visible }))
                                        }
                                        className={`p-1 rounded hover:bg-muted ${
                                            section.visible ? 'text-primary' : 'text-muted-foreground/50'
                                        }`}
                                        title={section.visible ? 'Ocultar sección' : 'Mostrar sección'}
                                    >
                                        {section.visible ? (
                                            <Eye className="h-3.5 w-3.5" />
                                        ) : (
                                            <EyeOff className="h-3.5 w-3.5" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            {isExpanded && (
                                <div className="p-3 pt-2 border-t border-border/60 bg-muted/20 space-y-2.5">
                                    {section.type === 'announcement_bar' && (
                                        <>
                                            <div className="grid gap-1">
                                                <Label className="text-[11px]">Texto del anuncio</Label>
                                                <Input
                                                    value={(props.text as string) || ''}
                                                    onChange={(e) => updateProp(section.id, 'text', e.target.value)}
                                                    className="h-8 text-xs"
                                                />
                                            </div>
                                            <div className="grid gap-1">
                                                <Label className="text-[11px]">Texto del enlace</Label>
                                                <Input
                                                    value={(props.ctaText as string) || ''}
                                                    onChange={(e) => updateProp(section.id, 'ctaText', e.target.value)}
                                                    className="h-8 text-xs"
                                                />
                                            </div>
                                        </>
                                    )}

                                    {section.type === 'hero_banner' && (
                                        <>
                                            <div className="grid gap-1">
                                                <Label className="text-[11px]">Etiqueta superior</Label>
                                                <Input
                                                    value={(props.badge as string) || ''}
                                                    onChange={(e) => updateProp(section.id, 'badge', e.target.value)}
                                                    className="h-8 text-xs"
                                                />
                                            </div>
                                            <div className="grid gap-1">
                                                <Label className="text-[11px]">Título Slide 1</Label>
                                                <Input
                                                    value={(props.title as string) || ''}
                                                    onChange={(e) => updateProp(section.id, 'title', e.target.value)}
                                                    className="h-8 text-xs"
                                                />
                                            </div>
                                            <div className="grid gap-1">
                                                <Label className="text-[11px]">Subtítulo Slide 1</Label>
                                                <Input
                                                    value={(props.subtitle as string) || ''}
                                                    onChange={(e) => updateProp(section.id, 'subtitle', e.target.value)}
                                                    className="h-8 text-xs"
                                                />
                                            </div>
                                            <ImageUploadField
                                                label="Imagen Slide 1 (opcional)"
                                                value={(props.imageUrl as string) || ''}
                                                empresaSlug={empresaSlug}
                                                onChange={(url) => updateProp(section.id, 'imageUrl', url)}
                                            />
                                            <div className="grid gap-1">
                                                <Label className="text-[11px]">Texto del botón</Label>
                                                <Input
                                                    value={(props.ctaText as string) || ''}
                                                    onChange={(e) => updateProp(section.id, 'ctaText', e.target.value)}
                                                    className="h-8 text-xs"
                                                />
                                            </div>
                                            <div className="grid gap-1 pt-1 border-t border-border/40">
                                                <Label className="text-[11px]">Título Slide 2 (opcional)</Label>
                                                <Input
                                                    value={(props.slide2Title as string) || ''}
                                                    onChange={(e) => updateProp(section.id, 'slide2Title', e.target.value)}
                                                    className="h-8 text-xs"
                                                />
                                            </div>
                                            <ImageUploadField
                                                label="Imagen Slide 2 (opcional)"
                                                value={(props.slide2ImageUrl as string) || ''}
                                                empresaSlug={empresaSlug}
                                                onChange={(url) => updateProp(section.id, 'slide2ImageUrl', url)}
                                            />
                                            {renderImageFitControls(section)}
                                        </>
                                    )}

                                    {section.type === 'benefits_bar' && (
                                        <>
                                            <div className="grid gap-1">
                                                <Label className="text-[11px]">Título central</Label>
                                                <Input
                                                    value={(props.heading as string) || ''}
                                                    onChange={(e) => updateProp(section.id, 'heading', e.target.value)}
                                                    className="h-8 text-xs"
                                                />
                                            </div>
                                            {[1, 2, 3, 4].map((num) => (
                                                <div key={num} className="grid grid-cols-2 gap-2">
                                                    <div className="grid gap-1">
                                                        <Label className="text-[11px]">Etiqueta {num}</Label>
                                                        <Input
                                                            value={(props[`item${num}Label`] as string) || ''}
                                                            onChange={(e) =>
                                                                updateProp(section.id, `item${num}Label`, e.target.value)
                                                            }
                                                            className="h-8 text-xs"
                                                        />
                                                    </div>
                                                    <div className="grid gap-1">
                                                        <Label className="text-[11px]">Dato {num}</Label>
                                                        <Input
                                                            value={(props[`item${num}Value`] as string) || ''}
                                                            onChange={(e) =>
                                                                updateProp(section.id, `item${num}Value`, e.target.value)
                                                            }
                                                            className="h-8 text-xs"
                                                        />
                                                    </div>
                                                </div>
                                            ))}
                                        </>
                                    )}

                                    {section.type === 'promo_banner' && (
                                        <>
                                            <div className="grid gap-1">
                                                <Label className="text-[11px]">Etiqueta superior</Label>
                                                <Input
                                                    value={(props.eyebrow as string) || ''}
                                                    onChange={(e) => updateProp(section.id, 'eyebrow', e.target.value)}
                                                    className="h-8 text-xs"
                                                />
                                            </div>
                                            <div className="grid gap-1">
                                                <Label className="text-[11px]">Título de colección</Label>
                                                <Input
                                                    value={(props.title as string) || ''}
                                                    onChange={(e) => updateProp(section.id, 'title', e.target.value)}
                                                    className="h-8 text-xs"
                                                />
                                            </div>
                                            <div className="grid gap-1">
                                                <Label className="text-[11px]">Subtítulo</Label>
                                                <Input
                                                    value={(props.subtitle as string) || ''}
                                                    onChange={(e) => updateProp(section.id, 'subtitle', e.target.value)}
                                                    className="h-8 text-xs"
                                                />
                                            </div>
                                            <div className="grid gap-1">
                                                <Label className="text-[11px]">Texto del botón</Label>
                                                <Input
                                                    value={(props.ctaText as string) || ''}
                                                    onChange={(e) => updateProp(section.id, 'ctaText', e.target.value)}
                                                    className="h-8 text-xs"
                                                />
                                            </div>
                                            <ImageUploadField
                                                label="Imagen de fondo (opcional)"
                                                value={(props.imageUrl as string) || ''}
                                                empresaSlug={empresaSlug}
                                                onChange={(url) => updateProp(section.id, 'imageUrl', url)}
                                            />
                                            <div className="grid grid-cols-2 gap-1.5 pt-1">
                                                {[1, 2, 3, 4].map((num) => (
                                                    <div key={num} className="grid gap-1">
                                                        <Label className="text-[10px]">Círculo {num}</Label>
                                                        <Input
                                                            value={(props[`pill${num}`] as string) || ''}
                                                            onChange={(e) =>
                                                                updateProp(section.id, `pill${num}`, e.target.value)
                                                            }
                                                            placeholder={`Colección ${num}`}
                                                            className="h-7 text-[11px]"
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                            {renderImageFitControls(section)}
                                        </>
                                    )}

                                    {section.type === 'product_catalog' && (
                                        <>
                                            <div className="grid gap-1">
                                                <Label className="text-[11px]">Título de la sección</Label>
                                                <Input
                                                    value={(props.title as string) || ''}
                                                    onChange={(e) => updateProp(section.id, 'title', e.target.value)}
                                                    className="h-8 text-xs"
                                                />
                                            </div>
                                            <div className="grid gap-1">
                                                <Label className="text-[11px]">Subtítulo</Label>
                                                <Input
                                                    value={(props.subtitle as string) || ''}
                                                    onChange={(e) => updateProp(section.id, 'subtitle', e.target.value)}
                                                    className="h-8 text-xs"
                                                />
                                            </div>
                                            <div className="grid gap-1">
                                                <Label className="text-[11px]">Columnas en escritorio</Label>
                                                <div className="grid grid-cols-2 gap-2">
                                                    {[3, 4].map((cols) => (
                                                        <button
                                                            key={cols}
                                                            type="button"
                                                            onClick={() => updateProp(section.id, 'columns', cols)}
                                                            className={`py-1.5 rounded-lg border text-xs font-semibold ${
                                                                (Number(props.columns) || 3) === cols
                                                                    ? 'border-primary bg-primary/10 text-primary'
                                                                    : 'border-border bg-background'
                                                            }`}
                                                        >
                                                            {cols} columnas
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
