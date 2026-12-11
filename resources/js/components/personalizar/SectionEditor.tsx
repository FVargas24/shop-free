import {
    ArrowDown,
    ArrowUp,
    ChevronDown,
    ChevronRight,
    Image as ImageIcon,
    Layout,
    RotateCcw,
    Type,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { ImageUploadField } from '@/components/personalizar/ImageUploadField';
import {
    createDefaultStorefrontConfig,
    type StorefrontConfig,
    type StorefrontDesign,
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
    focusedSectionId?: string | null;
    onChange: (nextConfig: StorefrontConfig) => void;
    onDesignChange: (patch: Partial<StorefrontDesign>) => void;
}

const SECTION_LABELS: Record<StorefrontSectionType, string> = {
    announcement_bar: 'Barra de Anuncios Superior',
    hero_banner: 'Banner Principal',
    benefits_bar: 'Slogan y 4 Beneficios',
    store_info: 'Horarios, Pagos y Ubicación',
    promo_banner: 'Banner de Colección',
    product_catalog: 'Catálogo de Productos',
};

export function SectionEditor({
    config,
    empresaSlug,
    nombreEmpresa,
    descripcion,
    focusedSectionId = null,
    onChange,
    onDesignChange,
}: SectionEditorProps) {
    const [expandedId, setExpandedId] = useState<string | null>(focusedSectionId || 'hero');
    const [heroPhotoTab, setHeroPhotoTab] = useState<1 | 2>(1);
    const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

    useEffect(() => {
        if (!focusedSectionId) return;
        setExpandedId(focusedSectionId);
        const el = sectionRefs.current[focusedSectionId];
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }, [focusedSectionId]);

    const design = config.design || {};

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
        const base = createDefaultStorefrontConfig(nombreEmpresa, descripcion);
        onChange({
            ...base,
            social: config.social,
        });
    };

    const renderBannerModeControl = (section: StorefrontSection) => {
        const isOnlyImage = Boolean(section.props?.hideText);

        return (
            <div className="grid gap-1.5">
                <Label className="text-[11px] font-semibold">Modo del Banner</Label>
                <div className="grid grid-cols-2 gap-1.5">
                    <button
                        type="button"
                        onClick={() => updateProp(section.id, 'hideText', false)}
                        className={`py-2 px-2.5 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                            !isOnlyImage
                                ? 'border-primary bg-primary/10 text-primary'
                                : 'border-border bg-background text-muted-foreground hover:text-foreground'
                        }`}
                    >
                        <Type className="h-3.5 w-3.5" />
                        Imagen + Texto
                    </button>
                    <button
                        type="button"
                        onClick={() => updateProp(section.id, 'hideText', true)}
                        className={`py-2 px-2.5 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                            isOnlyImage
                                ? 'border-primary bg-primary/10 text-primary'
                                : 'border-border bg-background text-muted-foreground hover:text-foreground'
                        }`}
                    >
                        <ImageIcon className="h-3.5 w-3.5" />
                        Solo Imagen
                    </button>
                </div>
            </div>
        );
    };

    const renderImageFitControls = (section: StorefrontSection) => {
        const props = section.props || {};
        const currentFit = (props.imageFit as string) || 'cover';
        const currentPos = (props.imagePosition as string) || 'center';

        return (
            <div className="space-y-2">
                <div className="grid gap-1">
                    <Label className="text-[11px] font-semibold">Cómo mostrar la imagen</Label>
                    <div className="grid grid-cols-2 gap-1.5">
                        {[
                            { id: 'cover', label: 'Llenar espacio' },
                            { id: 'contain', label: 'Mostrar entera' },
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
                    <p className="text-[10px] text-muted-foreground">
                        Usa &ldquo;Mostrar entera&rdquo; si tu imagen ya tiene texto o diseño.
                    </p>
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
            {/* Diseño de Cabecera */}
            <div className="rounded-xl border border-border bg-muted/20 p-3 space-y-2">
                <Label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                    <Layout className="h-3.5 w-3.5" />
                    Cabecera de la Tienda
                </Label>
                <div className="grid grid-cols-2 gap-1.5">
                    {[
                        { id: 'classic', label: 'Clásica' },
                        { id: 'centered', label: 'Logo al centro' },
                        { id: 'search', label: 'Buscador abierto' },
                        { id: 'bio', label: 'Perfil Redes / Bio' },
                    ].map((opt) => (
                        <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                                onDesignChange({
                                    headerStyle: opt.id as StorefrontDesign['headerStyle'],
                                })
                            }
                            className={`py-1.5 px-2 rounded-lg border text-[11px] font-semibold transition-all ${
                                (design.headerStyle || 'classic') === opt.id
                                    ? 'border-primary bg-primary/10 text-primary'
                                    : 'border-border bg-background text-muted-foreground hover:text-foreground'
                            }`}
                        >
                            {opt.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex items-center justify-between gap-2">
                <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Bloques de la Tienda
                    </h3>
                    <p className="text-[11px] text-muted-foreground">
                        Enciende, reordena o toca cualquier sección de la vista previa.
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
                    Reiniciar
                </Button>
            </div>

            <div className="space-y-2.5">
                {config.sections.map((section, index) => {
                    const isExpanded = expandedId === section.id;
                    const label = SECTION_LABELS[section.type] || section.type;
                    const props = section.props || {};
                    const isOnlyImage = Boolean(props.hideText);

                    return (
                        <div
                            key={section.id}
                            ref={(el) => {
                                sectionRefs.current[section.id] = el;
                            }}
                            className={`rounded-xl border border-border bg-background overflow-hidden transition-opacity ${
                                section.visible ? '' : 'opacity-65'
                            }`}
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
                                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition-colors ${
                                            section.visible
                                                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                                                : 'bg-muted text-muted-foreground'
                                        }`}
                                    >
                                        {section.visible ? 'Visible' : 'Oculto'}
                                    </button>
                                </div>
                            </div>

                            {isExpanded && (
                                <div className="p-3 pt-2.5 border-t border-border/60 bg-muted/20 space-y-3">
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
                                                <Label className="text-[11px] font-semibold">Estilo de Portada</Label>
                                                <div className="grid grid-cols-2 gap-1.5">
                                                    {[
                                                        { id: 'split', label: 'Dividido' },
                                                        { id: 'overlay', label: 'Foto Completa' },
                                                        { id: 'centered', label: 'Centrado' },
                                                        { id: 'compact', label: 'Compacto' },
                                                    ].map((opt) => (
                                                        <button
                                                            key={opt.id}
                                                            type="button"
                                                            onClick={() =>
                                                                onDesignChange({
                                                                    heroVariant: opt.id as StorefrontDesign['heroVariant'],
                                                                })
                                                            }
                                                            className={`py-1.5 px-2 rounded-lg border text-[11px] font-semibold ${
                                                                (design.heroVariant || 'overlay') === opt.id
                                                                    ? 'border-primary bg-primary/10 text-primary'
                                                                    : 'border-border bg-background'
                                                            }`}
                                                        >
                                                            {opt.label}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>

                                            {renderBannerModeControl(section)}

                                            <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-muted">
                                                {([1, 2] as const).map((num) => (
                                                    <button
                                                        key={num}
                                                        type="button"
                                                        onClick={() => setHeroPhotoTab(num)}
                                                        className={`py-1 rounded-md text-[11px] font-bold transition-all ${
                                                            heroPhotoTab === num
                                                                ? 'bg-background text-foreground shadow-2xs'
                                                                : 'text-muted-foreground'
                                                        }`}
                                                    >
                                                        Foto {num}
                                                    </button>
                                                ))}
                                            </div>

                                            {heroPhotoTab === 1 ? (
                                                <>
                                                    <ImageUploadField
                                                        label="Imagen principal (Foto 1)"
                                                        value={(props.imageUrl as string) || ''}
                                                        empresaSlug={empresaSlug}
                                                        onChange={(url) => updateProp(section.id, 'imageUrl', url)}
                                                    />
                                                    {renderImageFitControls(section)}

                                                    {!isOnlyImage && (
                                                        <div className="space-y-2 pt-2 border-t border-border/40">
                                                            <div className="grid gap-1">
                                                                <Label className="text-[11px]">Etiqueta superior</Label>
                                                                <Input
                                                                    value={(props.badge as string) || ''}
                                                                    onChange={(e) => updateProp(section.id, 'badge', e.target.value)}
                                                                    className="h-8 text-xs"
                                                                />
                                                            </div>
                                                            <div className="grid gap-1">
                                                                <Label className="text-[11px]">Título</Label>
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
                                                        </div>
                                                    )}
                                                </>
                                            ) : (
                                                <>
                                                    <ImageUploadField
                                                        label="Imagen secundaria (Foto 2)"
                                                        value={(props.slide2ImageUrl as string) || ''}
                                                        empresaSlug={empresaSlug}
                                                        onChange={(url) => updateProp(section.id, 'slide2ImageUrl', url)}
                                                    />
                                                    {!isOnlyImage && (
                                                        <div className="space-y-2 pt-2 border-t border-border/40">
                                                            <div className="grid gap-1">
                                                                <Label className="text-[11px]">Título Foto 2</Label>
                                                                <Input
                                                                    value={(props.slide2Title as string) || ''}
                                                                    onChange={(e) => updateProp(section.id, 'slide2Title', e.target.value)}
                                                                    className="h-8 text-xs"
                                                                />
                                                            </div>
                                                            <div className="grid gap-1">
                                                                <Label className="text-[11px]">Subtítulo Foto 2</Label>
                                                                <Input
                                                                    value={(props.slide2Subtitle as string) || ''}
                                                                    onChange={(e) =>
                                                                        updateProp(section.id, 'slide2Subtitle', e.target.value)
                                                                    }
                                                                    className="h-8 text-xs"
                                                                />
                                                            </div>
                                                        </div>
                                                    )}
                                                </>
                                            )}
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

                                    {section.type === 'store_info' && (
                                        <>
                                            <div className="grid gap-1">
                                                <Label className="text-[11px]">Título del bloque</Label>
                                                <Input
                                                    value={(props.title as string) || ''}
                                                    onChange={(e) => updateProp(section.id, 'title', e.target.value)}
                                                    className="h-8 text-xs"
                                                />
                                            </div>
                                            <div className="grid gap-1">
                                                <Label className="text-[11px]">Horarios de atención</Label>
                                                <Input
                                                    value={(props.schedule as string) || ''}
                                                    onChange={(e) => updateProp(section.id, 'schedule', e.target.value)}
                                                    placeholder="Ej: Lun a Sáb • 09:00 a 20:00"
                                                    className="h-8 text-xs"
                                                />
                                            </div>
                                            <div className="grid gap-1">
                                                <Label className="text-[11px]">Ubicación / Cobertura</Label>
                                                <Input
                                                    value={(props.address as string) || ''}
                                                    onChange={(e) => updateProp(section.id, 'address', e.target.value)}
                                                    placeholder="Ej: Av. Principal #123 o Envíos Nacionales"
                                                    className="h-8 text-xs"
                                                />
                                            </div>
                                            <div className="grid gap-1">
                                                <Label className="text-[11px]">Métodos de pago</Label>
                                                <Input
                                                    value={(props.paymentMethods as string) || ''}
                                                    onChange={(e) => updateProp(section.id, 'paymentMethods', e.target.value)}
                                                    placeholder="Ej: QR, Transferencia y Efectivo"
                                                    className="h-8 text-xs"
                                                />
                                            </div>
                                            <div className="grid gap-1">
                                                <Label className="text-[11px]">Nota de envíos / entregas</Label>
                                                <Input
                                                    value={(props.deliveryNote as string) || ''}
                                                    onChange={(e) => updateProp(section.id, 'deliveryNote', e.target.value)}
                                                    placeholder="Ej: Entregas en el día"
                                                    className="h-8 text-xs"
                                                />
                                            </div>
                                        </>
                                    )}

                                    {section.type === 'promo_banner' && (
                                        <>
                                            {renderBannerModeControl(section)}

                                            <ImageUploadField
                                                label="Imagen de fondo"
                                                value={(props.imageUrl as string) || ''}
                                                empresaSlug={empresaSlug}
                                                onChange={(url) => updateProp(section.id, 'imageUrl', url)}
                                            />
                                            {renderImageFitControls(section)}

                                            {!isOnlyImage && (
                                                <div className="space-y-2 pt-2 border-t border-border/40">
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
                                                </div>
                                            )}

                                            <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-border/40">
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
                                        </>
                                    )}

                                    {section.type === 'product_catalog' && (
                                        <>
                                            <div className="grid gap-1">
                                                <Label className="text-[11px] font-semibold">Estilo del Catálogo</Label>
                                                <div className="grid grid-cols-2 gap-1.5">
                                                    {[
                                                        { id: 'tabs', label: 'Pestañas Arriba' },
                                                        { id: 'menu', label: 'Carta / Menú' },
                                                        { id: 'lookbook', label: 'Lookbook Moda' },
                                                        { id: 'sidebar', label: 'Barra Lateral' },
                                                    ].map((opt) => (
                                                        <button
                                                            key={opt.id}
                                                            type="button"
                                                            onClick={() =>
                                                                onDesignChange({
                                                                    catalogVariant: opt.id as StorefrontDesign['catalogVariant'],
                                                                })
                                                            }
                                                            className={`py-1.5 px-2 rounded-lg border text-[11px] font-semibold ${
                                                                (design.catalogVariant || 'tabs') === opt.id
                                                                    ? 'border-primary bg-primary/10 text-primary'
                                                                    : 'border-border bg-background'
                                                            }`}
                                                        >
                                                            {opt.label}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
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
