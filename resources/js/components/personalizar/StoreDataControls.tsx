import { Lock, MessageCircle } from 'lucide-react';

import { ImageUploadField } from '@/components/personalizar/ImageUploadField';
import { type StorefrontConfig, type StorefrontDesign } from '@/components/storefront/types';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface StoreDataControlsProps {
    nombreEmpresa: string;
    slug: string;
    celular: string;
    descripcion: string;
    logoUrl: string;
    storefrontConfig: StorefrontConfig;
    errors: Record<string, string>;
    onCelularChange: (value: string) => void;
    onDescripcionChange: (value: string) => void;
    onLogoUrlChange: (url: string) => void;
    onDesignChange: (patch: Partial<StorefrontDesign>) => void;
    onSocialChange: (key: 'instagram' | 'facebook' | 'tiktok', value: string) => void;
}

export function StoreDataControls({
    nombreEmpresa,
    slug,
    celular,
    descripcion,
    logoUrl,
    storefrontConfig,
    errors,
    onCelularChange,
    onDescripcionChange,
    onLogoUrlChange,
    onDesignChange,
    onSocialChange,
}: StoreDataControlsProps) {
    const showFloatingWhatsapp = storefrontConfig.design?.showFloatingWhatsapp !== false;

    return (
        <div className="space-y-4">
            <div className="grid gap-1.5">
                <Label
                    htmlFor="nombre_empresa"
                    className="text-xs font-semibold flex items-center justify-between"
                >
                    <span>Nombre de tu Tienda</span>
                    <span className="flex items-center gap-1 text-[10px] font-semibold text-amber-600">
                        <Lock className="h-3 w-3" /> Único
                    </span>
                </Label>
                <Input
                    id="nombre_empresa"
                    value={nombreEmpresa}
                    disabled
                    readOnly
                    className="h-9 bg-muted/60 text-muted-foreground text-xs font-bold uppercase"
                />
            </div>

            <div className="grid gap-1.5">
                <Label htmlFor="celular" className="text-xs font-semibold">
                    WhatsApp de Pedidos
                </Label>
                <Input
                    id="celular"
                    value={celular}
                    onChange={(e) => onCelularChange(e.target.value)}
                    placeholder="Ej: 71234567"
                    className="h-9 text-xs"
                />
                {errors.celular && <p className="text-[11px] text-destructive">{errors.celular}</p>}
            </div>

            <label className="flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/20 p-3 cursor-pointer">
                <div className="flex items-center gap-2.5">
                    <div className="h-8 w-8 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center shrink-0">
                        <MessageCircle className="h-4 w-4" />
                    </div>
                    <div>
                        <span className="text-xs font-bold text-foreground block">
                            Botón flotante de WhatsApp
                        </span>
                        <span className="text-[11px] text-muted-foreground">
                            Permite que tus clientes te escriban desde cualquier parte
                        </span>
                    </div>
                </div>
                <input
                    type="checkbox"
                    checked={showFloatingWhatsapp}
                    onChange={(e) => onDesignChange({ showFloatingWhatsapp: e.target.checked })}
                    className="h-4 w-4 rounded text-emerald-600 cursor-pointer"
                />
            </label>

            <div className="grid gap-1.5">
                <Label htmlFor="descripcion" className="text-xs font-semibold">
                    Slogan / Descripción Corta
                </Label>
                <Input
                    id="descripcion"
                    value={descripcion}
                    onChange={(e) => onDescripcionChange(e.target.value)}
                    placeholder="Ej: Envíos a todo el país"
                    className="h-9 text-xs"
                />
                {errors.descripcion && (
                    <p className="text-[11px] text-destructive">{errors.descripcion}</p>
                )}
            </div>

            <ImageUploadField
                label="Logo de la Tienda (opcional)"
                value={logoUrl}
                empresaSlug={slug}
                onChange={onLogoUrlChange}
            />

            <div className="space-y-2 pt-2 border-t">
                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">
                    Redes Sociales (Pie y Bio)
                </Label>
                <Input
                    value={storefrontConfig.social?.instagram || ''}
                    onChange={(e) => onSocialChange('instagram', e.target.value)}
                    placeholder="URL de Instagram (https://instagram.com/...)"
                    className="h-8 text-xs"
                />
                <Input
                    value={storefrontConfig.social?.facebook || ''}
                    onChange={(e) => onSocialChange('facebook', e.target.value)}
                    placeholder="URL de Facebook (https://facebook.com/...)"
                    className="h-8 text-xs"
                />
                <Input
                    value={storefrontConfig.social?.tiktok || ''}
                    onChange={(e) => onSocialChange('tiktok', e.target.value)}
                    placeholder="URL de TikTok (https://tiktok.com/@...)"
                    className="h-8 text-xs"
                />
            </div>
        </div>
    );
}
