import { Check, ChevronDown, Layers, Layout, Moon, Palette, RotateCcw, SlidersHorizontal, Sun, SunMoon, Type } from 'lucide-react';
import { useState } from 'react';

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { type StorefrontDesign } from '@/components/storefront/types';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { BACKGROUND_THEMES, COLOR_THEMES, FONT_THEMES, resolveAccentHex } from '@/lib/theme-config';

interface StyleControlsProps {
    temaColor: string;
    tipografia: string;
    fondoEstilo: string;
    design: StorefrontDesign;
    onTemaColorChange: (colorId: string) => void;
    onTipografiaChange: (fontId: string) => void;
    onFondoEstiloChange: (bgId: string) => void;
    onDesignChange: (patch: Partial<StorefrontDesign>) => void;
}

export function StyleControls({
    temaColor,
    tipografia,
    fondoEstilo,
    design,
    onTemaColorChange,
    onTipografiaChange,
    onFondoEstiloChange,
    onDesignChange,
}: StyleControlsProps) {
    const [advancedOpen, setAdvancedOpen] = useState(false);
    const activeAccent = resolveAccentHex(temaColor, design);
    const hasCustomHex = Boolean(design.customAccentHex?.trim());

    return (
        <div className="space-y-5">
            {/* 1. Color Principal */}
            <div className="space-y-2.5">
                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                    <Palette className="h-3.5 w-3.5" />
                    Color Principal
                </Label>

                <div className="flex flex-wrap gap-2">
                    {Object.values(COLOR_THEMES).map((theme) => {
                        const isSelected = !hasCustomHex && temaColor === theme.id;
                        return (
                            <button
                                type="button"
                                key={theme.id}
                                onClick={() => {
                                    onTemaColorChange(theme.id);
                                    onDesignChange({ customAccentHex: '' });
                                }}
                                title={theme.name}
                                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-xs font-medium transition-all ${
                                    isSelected
                                        ? 'border-primary ring-2 ring-primary/20 bg-muted font-semibold'
                                        : 'border-border hover:bg-muted/50'
                                }`}
                            >
                                <span
                                    className="w-3.5 h-3.5 rounded-full border border-black/10"
                                    style={{ backgroundColor: theme.bgHex }}
                                />
                                <span>{theme.name.split(' ')[0]}</span>
                                {isSelected && <Check className="h-3 w-3 text-primary" />}
                            </button>
                        );
                    })}
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-border bg-muted/30 p-2">
                    <input
                        type="color"
                        value={activeAccent}
                        onChange={(e) => onDesignChange({ customAccentHex: e.target.value })}
                        className="h-7 w-9 rounded-lg border border-border cursor-pointer bg-transparent shrink-0"
                        title="Elegir color exacto"
                    />
                    <span className="text-[11px] font-medium text-muted-foreground">Color propio:</span>
                    <Input
                        value={design.customAccentHex || ''}
                        onChange={(e) => onDesignChange({ customAccentHex: e.target.value })}
                        placeholder={activeAccent}
                        maxLength={7}
                        className="h-7 text-xs font-mono flex-1"
                    />
                    {hasCustomHex && (
                        <button
                            type="button"
                            onClick={() => onDesignChange({ customAccentHex: '' })}
                            className="p-1.5 rounded-lg border border-border bg-background text-muted-foreground hover:text-foreground shrink-0"
                            title="Usar color de plantilla"
                        >
                            <RotateCcw className="h-3 w-3" />
                        </button>
                    )}
                </div>
            </div>

            {/* 2. Ambiente Claro / Oscuro */}
            <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                    <SunMoon className="h-3.5 w-3.5" />
                    Modo de la Tienda
                </Label>
                <div className="grid grid-cols-3 gap-2">
                    {[
                        { id: 'light', label: 'Claro', icon: Sun },
                        { id: 'dark', label: 'Oscuro', icon: Moon },
                        { id: 'auto', label: 'Automático', icon: SunMoon },
                    ].map((opt) => {
                        const Icon = opt.icon;
                        const isSelected = (design.surfaceTone || 'auto') === opt.id;
                        return (
                            <button
                                key={opt.id}
                                type="button"
                                onClick={() =>
                                    onDesignChange({
                                        surfaceTone: opt.id as StorefrontDesign['surfaceTone'],
                                    })
                                }
                                className={`py-2 px-2 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                                    isSelected
                                        ? 'border-primary ring-2 ring-primary/20 bg-primary/5 text-foreground'
                                        : 'border-border bg-background text-muted-foreground hover:text-foreground'
                                }`}
                            >
                                <Icon className="h-3.5 w-3.5" />
                                <span>{opt.label}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* 3. Tipografía */}
            <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                    <Type className="h-3.5 w-3.5" />
                    Tipo de Letra
                </Label>
                <div className="grid grid-cols-2 gap-1.5">
                    {Object.values(FONT_THEMES).map((font) => {
                        const isSelected = tipografia === font.id;
                        return (
                            <button
                                type="button"
                                key={font.id}
                                onClick={() => onTipografiaChange(font.id)}
                                className={`p-2 rounded-xl border text-left transition-all ${font.fontClass} ${
                                    isSelected
                                        ? 'border-primary ring-2 ring-primary/20 bg-primary/5'
                                        : 'border-border bg-background hover:bg-muted/40'
                                }`}
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold truncate">{font.name}</span>
                                    {isSelected && <Check className="h-3 w-3 text-primary shrink-0" />}
                                </div>
                                <span className="text-[10px] text-muted-foreground block font-sans truncate">
                                    {font.category}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* 4. Más opciones visuales (Colapsado por defecto para no asustar) */}
            <Collapsible open={advancedOpen} onOpenChange={setAdvancedOpen} className="rounded-xl border border-border bg-muted/20">
                <CollapsibleTrigger asChild>
                    <button
                        type="button"
                        className="w-full flex items-center justify-between p-3 text-xs font-bold text-foreground hover:bg-muted/40 rounded-xl transition-colors"
                    >
                        <span className="flex items-center gap-2">
                            <SlidersHorizontal className="h-3.5 w-3.5 text-primary" />
                            Más opciones visuales (opcional)
                        </span>
                        <ChevronDown
                            className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
                                advancedOpen ? 'rotate-180' : ''
                            }`}
                        />
                    </button>
                </CollapsibleTrigger>

                <CollapsibleContent className="p-3 pt-1 space-y-4 border-t border-border/60">
                    {/* Menú superior */}
                    <div className="space-y-1.5">
                        <Label className="text-[11px] font-semibold flex items-center gap-1.5">
                            <Layout className="h-3 w-3" />
                            Menú Superior Flotante
                        </Label>
                        <div className="grid grid-cols-2 gap-1.5">
                            {[
                                { id: 'floating', label: 'Flotante Redondeado' },
                                { id: 'centered', label: 'Logo al Centro' },
                                { id: 'search', label: 'Buscador Abierto' },
                                { id: 'bio', label: 'Perfil Redes' },
                            ].map((opt) => {
                                const currentHeader =
                                    design.headerStyle === 'classic' || !design.headerStyle
                                        ? 'floating'
                                        : design.headerStyle;
                                return (
                                    <button
                                        key={opt.id}
                                        type="button"
                                        onClick={() =>
                                            onDesignChange({
                                                headerStyle: opt.id as StorefrontDesign['headerStyle'],
                                            })
                                        }
                                        className={`py-1.5 px-2 rounded-lg border text-[11px] font-semibold ${
                                            currentHeader === opt.id
                                                ? 'border-primary bg-primary/10 text-primary'
                                                : 'border-border bg-background text-muted-foreground'
                                        }`}
                                    >
                                        {opt.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Portada y Catálogo */}
                    <div className="space-y-1.5">
                        <span className="text-[11px] font-semibold block">Estilo de Portada</span>
                        <div className="grid grid-cols-2 gap-1.5">
                            {[
                                { id: 'split', label: 'Dividida' },
                                { id: 'overlay', label: 'Foto Completa' },
                                { id: 'centered', label: 'Centrada' },
                                { id: 'compact', label: 'Compacta' },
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
                                            : 'border-border bg-background text-muted-foreground'
                                    }`}
                                >
                                    {opt.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <span className="text-[11px] font-semibold block">Estilo del Catálogo</span>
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
                                            : 'border-border bg-background text-muted-foreground'
                                    }`}
                                >
                                    {opt.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Forma de fotos y tarjetas */}
                    <div className="space-y-1.5">
                        <span className="text-[11px] font-semibold block">Forma de las fotos</span>
                        <div className="grid grid-cols-3 gap-1.5">
                            {[
                                { id: '1:1', label: 'Cuadrada' },
                                { id: '4:5', label: 'Vertical' },
                                { id: '4:3', label: 'Horizontal' },
                            ].map((opt) => (
                                <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() =>
                                        onDesignChange({
                                            imageAspect: opt.id as StorefrontDesign['imageAspect'],
                                        })
                                    }
                                    className={`py-1.5 px-2 rounded-lg border text-[11px] font-semibold ${
                                        (design.imageAspect || '1:1') === opt.id
                                            ? 'border-primary bg-primary/10 text-primary'
                                            : 'border-border bg-background text-muted-foreground'
                                    }`}
                                >
                                    {opt.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <span className="text-[11px] font-semibold block">Tarjeta de producto</span>
                        <div className="grid grid-cols-3 gap-1.5">
                            {[
                                { id: 'clean', label: 'Limpia' },
                                { id: 'bordered', label: 'Con borde' },
                                { id: 'elevated', label: 'Sombra' },
                            ].map((opt) => (
                                <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() =>
                                        onDesignChange({
                                            cardStyle: opt.id as StorefrontDesign['cardStyle'],
                                        })
                                    }
                                    className={`py-1.5 px-2 rounded-lg border text-[11px] font-semibold ${
                                        (design.cardStyle || 'clean') === opt.id
                                            ? 'border-primary bg-primary/10 text-primary'
                                            : 'border-border bg-background text-muted-foreground'
                                    }`}
                                >
                                    {opt.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <span className="text-[11px] font-semibold block">Esquinas</span>
                        <div className="grid grid-cols-3 gap-1.5">
                            {[
                                { id: 'sharp', label: 'Rectas' },
                                { id: 'soft', label: 'Suaves' },
                                { id: 'pill', label: 'Redondas' },
                            ].map((opt) => (
                                <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() =>
                                        onDesignChange({
                                            radiusStyle: opt.id as StorefrontDesign['radiusStyle'],
                                        })
                                    }
                                    className={`py-1.5 px-2 rounded-lg border text-[11px] font-semibold ${
                                        (design.radiusStyle || 'soft') === opt.id
                                            ? 'border-primary bg-primary/10 text-primary'
                                            : 'border-border bg-background text-muted-foreground'
                                    }`}
                                >
                                    {opt.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Fondo */}
                    <div className="space-y-1.5">
                        <Label className="text-[11px] font-semibold flex items-center gap-1.5">
                            <Layers className="h-3 w-3" />
                            Textura de Fondo
                        </Label>
                        <div className="grid grid-cols-2 gap-1.5">
                            {BACKGROUND_THEMES.map((bg) => {
                                const isSelected = fondoEstilo === bg.id;
                                return (
                                    <button
                                        type="button"
                                        key={bg.id}
                                        onClick={() => onFondoEstiloChange(bg.id)}
                                        className={`p-1.5 rounded-lg border text-left text-[11px] font-semibold flex items-center justify-between ${
                                            isSelected
                                                ? 'border-primary bg-primary/10 text-primary'
                                                : 'border-border bg-background text-muted-foreground'
                                        }`}
                                    >
                                        <span className="truncate">{bg.name.split(' ')[0]}</span>
                                        {isSelected && <Check className="h-3 w-3 shrink-0" />}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </CollapsibleContent>
            </Collapsible>
        </div>
    );
}
