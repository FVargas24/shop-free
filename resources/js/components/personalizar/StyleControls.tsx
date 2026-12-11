import { Check, Layers, Moon, Palette, RotateCcw, Sparkles, Sun, SunMoon, Type } from 'lucide-react';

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
    const activeAccent = resolveAccentHex(temaColor, design);
    const hasCustomHex = Boolean(design.customAccentHex?.trim());

    return (
        <div className="space-y-6">
            {/* Color principal + selector HEX libre */}
            <div className="space-y-2.5">
                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                    <Palette className="h-3.5 w-3.5" />
                    Color de tu Marca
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
                                className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition-all ${
                                    isSelected
                                        ? 'border-primary ring-2 ring-primary/20 bg-muted'
                                        : 'border-border hover:bg-muted/50'
                                }`}
                            >
                                <span
                                    className="w-3.5 h-3.5 rounded-full border border-black/10"
                                    style={{ backgroundColor: theme.bgHex }}
                                />
                                <span>{theme.name}</span>
                                {isSelected && <Check className="h-3 w-3 text-primary" />}
                            </button>
                        );
                    })}
                </div>

                <div className="flex items-center gap-2 pt-1 rounded-xl border border-border bg-muted/30 p-2.5">
                    <input
                        type="color"
                        value={activeAccent}
                        onChange={(e) => onDesignChange({ customAccentHex: e.target.value })}
                        className="h-8 w-10 rounded-lg border border-border cursor-pointer bg-transparent shrink-0"
                        title="Elegir color exacto"
                    />
                    <div className="flex-1 min-w-0">
                        <span className="text-[11px] font-semibold text-foreground block">
                            Color exacto de tu marca
                        </span>
                        <Input
                            value={design.customAccentHex || ''}
                            onChange={(e) => onDesignChange({ customAccentHex: e.target.value })}
                            placeholder={activeAccent}
                            maxLength={7}
                            className="h-7 mt-1 text-xs font-mono"
                        />
                    </div>
                    {hasCustomHex && (
                        <button
                            type="button"
                            onClick={() => onDesignChange({ customAccentHex: '' })}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-border bg-background text-[11px] font-medium text-muted-foreground hover:text-foreground shrink-0"
                            title="Volver al color de plantilla"
                        >
                            <RotateCcw className="h-3 w-3" />
                            Reset
                        </button>
                    )}
                </div>
            </div>

            {/* Ambiente claro / oscuro */}
            <div className="space-y-2.5">
                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                    <SunMoon className="h-3.5 w-3.5" />
                    Ambiente de la Tienda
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
                                className={`py-2.5 px-2 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1 transition-all ${
                                    isSelected
                                        ? 'border-primary ring-2 ring-primary/20 bg-primary/5 text-foreground'
                                        : 'border-border bg-background text-muted-foreground hover:text-foreground'
                                }`}
                            >
                                <Icon className="h-4 w-4" />
                                <span>{opt.label}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Diseño de tarjetas y fotos */}
            <div className="space-y-3 rounded-xl border border-border bg-muted/20 p-3">
                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5" />
                    Forma de Productos y Fotos
                </Label>

                <div className="space-y-1">
                    <span className="text-[11px] font-semibold text-foreground block">
                        Forma de las fotos
                    </span>
                    <div className="grid grid-cols-3 gap-1.5">
                        {[
                            { id: '1:1', label: 'Cuadrada' },
                            { id: '4:5', label: 'Vertical Moda' },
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

                <div className="space-y-1">
                    <span className="text-[11px] font-semibold text-foreground block">
                        Estilo de tarjeta
                    </span>
                    <div className="grid grid-cols-3 gap-1.5">
                        {[
                            { id: 'clean', label: 'Limpia' },
                            { id: 'bordered', label: 'Con borde' },
                            { id: 'elevated', label: 'Con sombra' },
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

                <div className="space-y-1">
                    <span className="text-[11px] font-semibold text-foreground block">
                        Esquinas
                    </span>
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
            </div>

            {/* Tipografía */}
            <div className="space-y-2.5">
                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                    <Type className="h-3.5 w-3.5" />
                    Tipo de Letra
                </Label>
                <div className="grid grid-cols-2 gap-2">
                    {Object.values(FONT_THEMES).map((font) => {
                        const isSelected = tipografia === font.id;
                        return (
                            <button
                                type="button"
                                key={font.id}
                                onClick={() => onTipografiaChange(font.id)}
                                className={`p-2.5 rounded-xl border text-left transition-all ${font.fontClass} ${
                                    isSelected
                                        ? 'border-primary ring-2 ring-primary/20 bg-primary/5'
                                        : 'border-border bg-background'
                                }`}
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold">{font.name}</span>
                                    {isSelected && <Check className="h-3.5 w-3.5 text-primary" />}
                                </div>
                                <span className="text-[10px] text-muted-foreground block font-sans">
                                    {font.category}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Textura de Fondo */}
            <div className="space-y-2.5">
                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5" />
                    Textura de Fondo
                </Label>
                <div className="grid grid-cols-2 gap-2">
                    {BACKGROUND_THEMES.map((bg) => {
                        const isSelected = fondoEstilo === bg.id;
                        return (
                            <button
                                type="button"
                                key={bg.id}
                                onClick={() => onFondoEstiloChange(bg.id)}
                                className={`p-2.5 rounded-xl border text-left transition-all ${
                                    isSelected
                                        ? 'border-primary ring-2 ring-primary/20 bg-primary/5'
                                        : 'border-border bg-background'
                                }`}
                            >
                                <div
                                    className={`w-full h-8 rounded-lg mb-1.5 flex items-center justify-center text-[10px] font-mono ${bg.previewClass}`}
                                >
                                    {bg.name.split(' ')[0]}
                                </div>
                                <span className="font-semibold text-xs flex items-center justify-between">
                                    {bg.name.split(' ')[0]}
                                    {isSelected && <Check className="h-3.5 w-3.5 text-primary" />}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
