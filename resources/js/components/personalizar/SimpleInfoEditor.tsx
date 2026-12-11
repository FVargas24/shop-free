import { ChevronDown, Clock, Image as ImageIcon, Layers, Lock, MessageCircle, Share2, Store } from 'lucide-react';
import { useEffect, useState } from 'react';

import { ImageUploadField } from '@/components/personalizar/ImageUploadField';
import {
    type StorefrontConfig,
    type StorefrontDesign,
    type StorefrontSection,
} from '@/components/storefront/types';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface SimpleInfoEditorProps {
    nombreEmpresa: string;
    slug: string;
    celular: string;
    descripcion: string;
    logoUrl: string;
    config: StorefrontConfig;
    errors: Record<string, string>;
    focusedSectionId?: string | null;
    onCelularChange: (value: string) => void;
    onDescripcionChange: (value: string) => void;
    onLogoUrlChange: (url: string) => void;
    onConfigChange: (nextConfig: StorefrontConfig) => void;
    onDesignChange: (patch: Partial<StorefrontDesign>) => void;
    onSocialChange: (key: 'instagram' | 'facebook' | 'tiktok', value: string) => void;
}

export function SimpleInfoEditor({
    nombreEmpresa,
    slug,
    celular,
    descripcion,
    logoUrl,
    config,
    errors,
    focusedSectionId = null,
    onCelularChange,
    onDescripcionChange,
    onLogoUrlChange,
    onConfigChange,
    onDesignChange,
    onSocialChange,
}: SimpleInfoEditorProps) {
    const [extraSectionsOpen, setExtraSectionsOpen] = useState(false);

    useEffect(() => {
        if (
            focusedSectionId === 'announcement' ||
            focusedSectionId === 'benefits' ||
            focusedSectionId === 'promo' ||
            focusedSectionId === 'catalog'
        ) {
            setExtraSectionsOpen(true);
        }
    }, [focusedSectionId]);

    const getSection = (type: StorefrontSection['type']) =>
        config.sections.find((s) => s.type === type);

    const updateSection = (
        type: StorefrontSection['type'],
        updater: (section: StorefrontSection) => StorefrontSection,
    ) => {
        onConfigChange({
            ...config,
            sections: config.sections.map((sec) => (sec.type === type ? updater(sec) : sec)),
        });
    };

    const updateSectionProp = (
        type: StorefrontSection['type'],
        key: string,
        value: string | number | boolean,
    ) => {
        updateSection(type, (sec) => ({
            ...sec,
            props: { ...sec.props, [key]: value },
        }));
    };

    const toggleSectionVisible = (type: StorefrontSection['type']) => {
        updateSection(type, (sec) => ({ ...sec, visible: !sec.visible }));
    };

    const hero = getSection('hero_banner');
    const storeInfo = getSection('store_info');
    const announcement = getSection('announcement_bar');
    const benefits = getSection('benefits_bar');
    const promo = getSection('promo_banner');
    const catalog = getSection('product_catalog');
    const showFloatingWhatsapp = config.design?.showFloatingWhatsapp !== false;

    return (
        <div className="space-y-5">
            {/* 1. Datos de tu Negocio */}
            <div className="space-y-3 rounded-xl border border-border bg-background p-3.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    <Store className="h-3.5 w-3.5 text-primary" />
                    <span>Tu Negocio</span>
                </div>

                <div className="grid gap-1">
                    <Label htmlFor="nombre_empresa" className="text-[11px] font-semibold flex items-center justify-between">
                        <span>Nombre de tu Tienda</span>
                        <span className="flex items-center gap-1 text-[10px] text-amber-600">
                            <Lock className="h-2.5 w-2.5" /> Único
                        </span>
                    </Label>
                    <Input
                        id="nombre_empresa"
                        value={nombreEmpresa}
                        disabled
                        readOnly
                        className="h-8 bg-muted/60 text-muted-foreground text-xs font-bold uppercase"
                    />
                </div>

                <div className="grid gap-1">
                    <Label htmlFor="celular" className="text-[11px] font-semibold">
                        WhatsApp para recibir pedidos
                    </Label>
                    <Input
                        id="celular"
                        value={celular}
                        onChange={(e) => onCelularChange(e.target.value)}
                        placeholder="Ej: 71234567"
                        className="h-8 text-xs"
                    />
                    {errors.celular && <p className="text-[11px] text-destructive">{errors.celular}</p>}
                </div>

                <div className="grid gap-1">
                    <Label htmlFor="descripcion" className="text-[11px] font-semibold">
                        Slogan o descripción corta
                    </Label>
                    <Input
                        id="descripcion"
                        value={descripcion}
                        onChange={(e) => onDescripcionChange(e.target.value)}
                        placeholder="Ej: Envíos rápidos en todo el país"
                        className="h-8 text-xs"
                    />
                    {errors.descripcion && <p className="text-[11px] text-destructive">{errors.descripcion}</p>}
                </div>

                <ImageUploadField
                    label="Logo de la tienda (opcional)"
                    value={logoUrl}
                    empresaSlug={slug}
                    onChange={onLogoUrlChange}
                />

                <label className="flex items-center justify-between gap-2 pt-2 border-t border-border/60 cursor-pointer">
                    <span className="flex items-center gap-2 text-xs font-medium text-foreground">
                        <MessageCircle className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                        Botón flotante de WhatsApp
                    </span>
                    <input
                        type="checkbox"
                        checked={showFloatingWhatsapp}
                        onChange={(e) => onDesignChange({ showFloatingWhatsapp: e.target.checked })}
                        className="h-4 w-4 rounded text-emerald-600 cursor-pointer"
                    />
                </label>
            </div>

            {/* 2. Portada Principal */}
            {hero && (
                <div className="space-y-3 rounded-xl border border-border bg-background p-3.5">
                    <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                            <ImageIcon className="h-3.5 w-3.5 text-primary" />
                            Portada
                        </span>
                        <button
                            type="button"
                            onClick={() => toggleSectionVisible('hero_banner')}
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                                hero.visible
                                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                                    : 'bg-muted text-muted-foreground'
                            }`}
                        >
                            {hero.visible ? 'Visible' : 'Oculta'}
                        </button>
                    </div>

                    {hero.visible && (
                        <div className="space-y-2.5">
                            <ImageUploadField
                                label="Foto de portada"
                                value={(hero.props?.imageUrl as string) || ''}
                                empresaSlug={slug}
                                onChange={(url) => updateSectionProp('hero_banner', 'imageUrl', url)}
                            />
                            <div className="grid gap-1">
                                <Label className="text-[11px]">Título grande</Label>
                                <Input
                                    value={(hero.props?.title as string) || ''}
                                    onChange={(e) => updateSectionProp('hero_banner', 'title', e.target.value)}
                                    className="h-8 text-xs"
                                />
                            </div>
                            <div className="grid gap-1">
                                <Label className="text-[11px]">Texto debajo del título</Label>
                                <Input
                                    value={(hero.props?.subtitle as string) || ''}
                                    onChange={(e) => updateSectionProp('hero_banner', 'subtitle', e.target.value)}
                                    className="h-8 text-xs"
                                />
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* 3. Horarios, Pagos y Ubicación */}
            {storeInfo && (
                <div className="space-y-3 rounded-xl border border-border bg-background p-3.5">
                    <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                            <Clock className="h-3.5 w-3.5 text-primary" />
                            Horarios y Pagos
                        </span>
                        <button
                            type="button"
                            onClick={() => toggleSectionVisible('store_info')}
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                                storeInfo.visible
                                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                                    : 'bg-muted text-muted-foreground'
                            }`}
                        >
                            {storeInfo.visible ? 'Visible' : 'Oculto'}
                        </button>
                    </div>

                    {storeInfo.visible && (
                        <div className="space-y-2">
                            <div className="grid gap-1">
                                <Label className="text-[11px]">Horarios de atención</Label>
                                <Input
                                    value={(storeInfo.props?.schedule as string) || ''}
                                    onChange={(e) => updateSectionProp('store_info', 'schedule', e.target.value)}
                                    placeholder="Ej: Lun a Sáb • 09:00 a 20:00"
                                    className="h-8 text-xs"
                                />
                            </div>
                            <div className="grid gap-1">
                                <Label className="text-[11px]">Ubicación o cobertura</Label>
                                <Input
                                    value={(storeInfo.props?.address as string) || ''}
                                    onChange={(e) => updateSectionProp('store_info', 'address', e.target.value)}
                                    placeholder="Ej: Av. Principal #123 o Envíos a todo el país"
                                    className="h-8 text-xs"
                                />
                            </div>
                            <div className="grid gap-1">
                                <Label className="text-[11px]">Formas de pago</Label>
                                <Input
                                    value={(storeInfo.props?.paymentMethods as string) || ''}
                                    onChange={(e) => updateSectionProp('store_info', 'paymentMethods', e.target.value)}
                                    placeholder="Ej: QR, Transferencia y Efectivo"
                                    className="h-8 text-xs"
                                />
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* 4. Redes Sociales */}
            <div className="space-y-2 rounded-xl border border-border bg-background p-3.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    <Share2 className="h-3.5 w-3.5 text-primary" />
                    <span>Redes Sociales (opcional)</span>
                </div>
                <Input
                    value={config.social?.instagram || ''}
                    onChange={(e) => onSocialChange('instagram', e.target.value)}
                    placeholder="Link de Instagram (https://instagram.com/...)"
                    className="h-8 text-xs"
                />
                <Input
                    value={config.social?.facebook || ''}
                    onChange={(e) => onSocialChange('facebook', e.target.value)}
                    placeholder="Link de Facebook (https://facebook.com/...)"
                    className="h-8 text-xs"
                />
                <Input
                    value={config.social?.tiktok || ''}
                    onChange={(e) => onSocialChange('tiktok', e.target.value)}
                    placeholder="Link de TikTok (https://tiktok.com/@...)"
                    className="h-8 text-xs"
                />
            </div>

            {/* 5. Secciones adicionales (opcionales) */}
            <Collapsible
                open={extraSectionsOpen}
                onOpenChange={setExtraSectionsOpen}
                className="rounded-xl border border-border bg-muted/20"
            >
                <CollapsibleTrigger asChild>
                    <button
                        type="button"
                        className="w-full flex items-center justify-between p-3 text-xs font-bold text-foreground hover:bg-muted/40 rounded-xl transition-colors"
                    >
                        <span className="flex items-center gap-2">
                            <Layers className="h-3.5 w-3.5 text-primary" />
                            Secciones adicionales (opcional)
                        </span>
                        <ChevronDown
                            className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
                                extraSectionsOpen ? 'rotate-180' : ''
                            }`}
                        />
                    </button>
                </CollapsibleTrigger>

                <CollapsibleContent className="p-3 pt-1 space-y-4 border-t border-border/60">
                    {catalog && (
                        <div className="space-y-2">
                            <span className="text-[11px] font-bold text-foreground block">
                                Título del Catálogo
                            </span>
                            <Input
                                value={(catalog.props?.title as string) || ''}
                                onChange={(e) => updateSectionProp('product_catalog', 'title', e.target.value)}
                                className="h-8 text-xs"
                            />
                            <Input
                                value={(catalog.props?.subtitle as string) || ''}
                                onChange={(e) => updateSectionProp('product_catalog', 'subtitle', e.target.value)}
                                placeholder="Subtítulo del catálogo"
                                className="h-8 text-xs"
                            />
                        </div>
                    )}

                    {announcement && (
                        <div className="space-y-2 pt-2 border-t border-border/50">
                            <div className="flex items-center justify-between">
                                <span className="text-[11px] font-bold text-foreground">
                                    Barra superior de aviso
                                </span>
                                <button
                                    type="button"
                                    onClick={() => toggleSectionVisible('announcement_bar')}
                                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                        announcement.visible
                                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                                            : 'bg-muted text-muted-foreground'
                                    }`}
                                >
                                    {announcement.visible ? 'Visible' : 'Oculta'}
                                </button>
                            </div>
                            {announcement.visible && (
                                <Input
                                    value={(announcement.props?.text as string) || ''}
                                    onChange={(e) =>
                                        updateSectionProp('announcement_bar', 'text', e.target.value)
                                    }
                                    className="h-8 text-xs"
                                />
                            )}
                        </div>
                    )}

                    {benefits && (
                        <div className="space-y-2 pt-2 border-t border-border/50">
                            <div className="flex items-center justify-between">
                                <span className="text-[11px] font-bold text-foreground">
                                    Bloque de beneficios (4 datos)
                                </span>
                                <button
                                    type="button"
                                    onClick={() => toggleSectionVisible('benefits_bar')}
                                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                        benefits.visible
                                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                                            : 'bg-muted text-muted-foreground'
                                    }`}
                                >
                                    {benefits.visible ? 'Visible' : 'Oculto'}
                                </button>
                            </div>
                            {benefits.visible && (
                                <div className="space-y-2.5">
                                    <div className="grid gap-1">
                                        <Label className="text-[11px]">Título de beneficios</Label>
                                        <Input
                                            value={(benefits.props?.heading as string) || ''}
                                            onChange={(e) =>
                                                updateSectionProp('benefits_bar', 'heading', e.target.value)
                                            }
                                            className="h-8 text-xs"
                                        />
                                    </div>
                                    {[1, 2, 3, 4].map((num) => (
                                        <div key={num} className="grid grid-cols-2 gap-2">
                                            <Input
                                                value={(benefits.props?.[`item${num}Label`] as string) || ''}
                                                onChange={(e) =>
                                                    updateSectionProp(
                                                        'benefits_bar',
                                                        `item${num}Label`,
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder={`Beneficio ${num}`}
                                                className="h-8 text-xs"
                                            />
                                            <Input
                                                value={(benefits.props?.[`item${num}Value`] as string) || ''}
                                                onChange={(e) =>
                                                    updateSectionProp(
                                                        'benefits_bar',
                                                        `item${num}Value`,
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder={`Dato ${num}`}
                                                className="h-8 text-xs"
                                            />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {promo && (
                        <div className="space-y-2 pt-2 border-t border-border/50">
                            <div className="flex items-center justify-between">
                                <span className="text-[11px] font-bold text-foreground">
                                    Banner promocional inferior
                                </span>
                                <button
                                    type="button"
                                    onClick={() => toggleSectionVisible('promo_banner')}
                                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                        promo.visible
                                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                                            : 'bg-muted text-muted-foreground'
                                    }`}
                                >
                                    {promo.visible ? 'Visible' : 'Oculto'}
                                </button>
                            </div>
                            {promo.visible && (
                                <div className="space-y-2">
                                    <ImageUploadField
                                        label="Imagen promocional"
                                        value={(promo.props?.imageUrl as string) || ''}
                                        empresaSlug={slug}
                                        onChange={(url) => updateSectionProp('promo_banner', 'imageUrl', url)}
                                    />
                                    <Input
                                        value={(promo.props?.title as string) || ''}
                                        onChange={(e) => updateSectionProp('promo_banner', 'title', e.target.value)}
                                        placeholder="Título de promoción"
                                        className="h-8 text-xs"
                                    />
                                </div>
                            )}
                        </div>
                    )}
                </CollapsibleContent>
            </Collapsible>
        </div>
    );
}
