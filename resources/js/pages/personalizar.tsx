import { Head, useForm, usePage } from '@inertiajs/react';
import {
    Check,
    Eye,
    Layers,
    LayoutTemplate,
    Lock,
    Monitor,
    Palette,
    SlidersHorizontal,
    Smartphone,
    Sparkles,
    Store,
    Type,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';

import { BackgroundPattern } from '@/components/catalog/background-pattern';
import { ImageUploadField } from '@/components/personalizar/ImageUploadField';
import { SectionEditor } from '@/components/personalizar/SectionEditor';
import { StorefrontRenderer } from '@/components/storefront/StorefrontRenderer';
import {
    createDefaultStorefrontConfig,
    type Empresa,
    type Producto,
    type StorefrontConfig,
} from '@/components/storefront/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { BACKGROUND_THEMES, COLOR_THEMES, FONT_THEMES } from '@/lib/theme-config';
import { type BreadcrumbItem } from '@/types';

interface Props {
    empresa: Empresa;
    storefrontConfig: StorefrontConfig;
    productosMuestra: Producto[];
}

interface PersonalizarFormData {
    celular: string;
    descripcion: string;
    tema_color: string;
    fondo_estilo: string;
    tipografia: string;
    layout_vista: string;
    logo_url: string;
    storefront_config: StorefrontConfig;
    [key: string]: any;
}

const SAMPLE_PRODUCTS: Producto[] = [
    {
        id: 1,
        nombre: 'Termo Minimalista 500ml',
        precio: 85,
        stock: 12,
        imagen: null,
        tallas: ['500ml'],
        colores: [
            { nombre: 'Rojo', hex: '#E60012' },
            { nombre: 'Blanco', hex: '#f4f4f5' },
        ],
    },
    {
        id: 2,
        nombre: 'Organizador de Escritorio',
        precio: 120,
        stock: 6,
        imagen: null,
        tallas: ['Única'],
        colores: [{ nombre: 'Negro', hex: '#18181b' }],
    },
    {
        id: 3,
        nombre: 'Peluche Suave Colección',
        precio: 95,
        stock: 8,
        imagen: null,
        tallas: ['M'],
        colores: [{ nombre: 'Rosa', hex: '#f43f5e' }],
    },
    {
        id: 4,
        nombre: 'Set de Cuadernos Pastel',
        precio: 45,
        stock: 20,
        imagen: null,
        tallas: ['A5'],
        colores: [{ nombre: 'Menta', hex: '#10b981' }],
    },
];

export default function Personalizar({ empresa, storefrontConfig, productosMuestra }: Props) {
    const { tenant } = usePage().props as { tenant?: { slug?: string } };
    const slug = tenant?.slug || empresa.slug;

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Personalizar Catálogo',
            href: `/${slug}/personalizar`,
        },
    ];

    const [activeTab, setActiveTab] = useState<'secciones' | 'apariencia' | 'tienda'>('secciones');
    const [previewDevice, setPreviewDevice] = useState<'mobile' | 'desktop'>('desktop');
    const previewContainerRef = useRef<HTMLDivElement>(null);
    const [desktopScale, setDesktopScale] = useState(1);

    useEffect(() => {
        const el = previewContainerRef.current;
        if (!el) return;

        const updateScale = () => {
            const width = el.clientWidth;
            setDesktopScale(width > 0 ? Math.min(1, width / 1280) : 1);
        };

        updateScale();
        const observer = new ResizeObserver(updateScale);
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const initialConfig =
        storefrontConfig?.sections?.length > 0
            ? storefrontConfig
            : createDefaultStorefrontConfig(empresa.nombre_empresa, empresa.descripcion);

    const { data, setData, patch, processing, recentlySuccessful, errors } = useForm<PersonalizarFormData>({
        celular: empresa.celular || '',
        descripcion: empresa.descripcion || '',
        tema_color: empresa.tema_color || 'crimson',
        fondo_estilo: empresa.fondo_estilo || 'clean',
        tipografia: empresa.tipografia || 'inter',
        layout_vista: empresa.layout_vista || 'grid',
        logo_url: empresa.logo_url || '',
        storefront_config: initialConfig,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        patch(route('personalizar.update', { empresa: slug }), {
            preserveScroll: true,
            onSuccess: () => toast.success('Diseño actualizado correctamente'),
            onError: (errs) => {
                const firstKey = Object.keys(errs)[0];
                toast.error(errs[firstKey] || 'Revisa los campos con error antes de guardar.');
            },
        });
    };

    const currentTheme = COLOR_THEMES[data.tema_color] || COLOR_THEMES.crimson;
    const currentFont = FONT_THEMES[data.tipografia] || FONT_THEMES.inter;
    const previewProducts = productosMuestra.length > 0 ? productosMuestra : SAMPLE_PRODUCTS;

    const previewEmpresa: Empresa = {
        ...empresa,
        celular: data.celular,
        descripcion: data.descripcion,
        tema_color: data.tema_color,
        fondo_estilo: data.fondo_estilo,
        tipografia: data.tipografia,
        layout_vista: data.layout_vista,
        logo_url: data.logo_url,
        storefront_config: data.storefront_config,
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Personalizar Mi Catálogo" />

            <div className="flex flex-col lg:flex-row flex-1 h-full min-h-[calc(100vh-4rem)]">
                {/* PANEL IZQUIERDO: CONTROLES */}
                <div className="w-full lg:w-[450px] lg:shrink-0 border-r border-border bg-card p-5 overflow-y-auto space-y-5">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <Sparkles className="h-5 w-5 text-primary" />
                            <h1 className="text-lg font-bold tracking-tight">Personalizador Visual</h1>
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Plantilla base minimalista. Edita las secciones o el estilo y revisa la vista previa en vivo.
                        </p>
                    </div>

                    {/* 3 Pestañas claras */}
                    <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-muted">
                        <button
                            type="button"
                            onClick={() => setActiveTab('secciones')}
                            className={`py-2 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-all ${
                                activeTab === 'secciones'
                                    ? 'bg-background text-foreground shadow-xs'
                                    : 'text-muted-foreground hover:text-foreground'
                            }`}
                        >
                            <SlidersHorizontal className="h-3.5 w-3.5" />
                            Secciones
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab('apariencia')}
                            className={`py-2 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-all ${
                                activeTab === 'apariencia'
                                    ? 'bg-background text-foreground shadow-xs'
                                    : 'text-muted-foreground hover:text-foreground'
                            }`}
                        >
                            <Palette className="h-3.5 w-3.5" />
                            Apariencia
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab('tienda')}
                            className={`py-2 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-all ${
                                activeTab === 'tienda'
                                    ? 'bg-background text-foreground shadow-xs'
                                    : 'text-muted-foreground hover:text-foreground'
                            }`}
                        >
                            <Store className="h-3.5 w-3.5" />
                            Tienda
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {activeTab === 'secciones' && (
                            <SectionEditor
                                config={data.storefront_config}
                                empresaSlug={slug}
                                nombreEmpresa={empresa.nombre_empresa}
                                descripcion={data.descripcion}
                                onChange={(next) => setData('storefront_config', next)}
                            />
                        )}

                        {activeTab === 'apariencia' && (
                            <div className="space-y-6">
                                {/* Color de marca */}
                                <div className="space-y-2.5">
                                    <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                                        <Palette className="h-3.5 w-3.5" />
                                        Color de tu Marca
                                    </Label>
                                    <div className="flex flex-wrap gap-2">
                                        {Object.values(COLOR_THEMES).map((theme) => {
                                            const isSelected = data.tema_color === theme.id;
                                            return (
                                                <button
                                                    type="button"
                                                    key={theme.id}
                                                    onClick={() => setData('tema_color', theme.id)}
                                                    className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition-all ${
                                                        isSelected
                                                            ? 'border-primary ring-2 ring-primary/20 bg-muted'
                                                            : 'border-border hover:bg-muted/50'
                                                    }`}
                                                >
                                                    <span
                                                        className="w-3.5 h-3.5 rounded-full"
                                                        style={{ backgroundColor: theme.bgHex }}
                                                    />
                                                    <span>{theme.name}</span>
                                                    {isSelected && <Check className="h-3 w-3 text-primary" />}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Tipografía */}
                                <div className="space-y-2.5">
                                    <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                                        <Type className="h-3.5 w-3.5" />
                                        Tipografía
                                    </Label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {Object.values(FONT_THEMES).map((font) => {
                                            const isSelected = data.tipografia === font.id;
                                            return (
                                                <button
                                                    type="button"
                                                    key={font.id}
                                                    onClick={() => setData('tipografia', font.id)}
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

                                {/* Fondo */}
                                <div className="space-y-2.5">
                                    <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                                        <Layers className="h-3.5 w-3.5" />
                                        Estilo de Fondo
                                    </Label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {BACKGROUND_THEMES.map((bg) => {
                                            const isSelected = data.fondo_estilo === bg.id;
                                            return (
                                                <button
                                                    type="button"
                                                    key={bg.id}
                                                    onClick={() => setData('fondo_estilo', bg.id)}
                                                    className={`p-2.5 rounded-xl border text-left transition-all ${
                                                        isSelected
                                                            ? 'border-primary ring-2 ring-primary/20 bg-primary/5'
                                                            : 'border-border bg-background'
                                                    }`}
                                                >
                                                    <div
                                                        className={`w-full h-9 rounded-lg mb-1.5 flex items-center justify-center text-[10px] font-mono ${bg.previewClass}`}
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

                                {/* Layout */}
                                <div className="space-y-2.5">
                                    <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                                        <LayoutTemplate className="h-3.5 w-3.5" />
                                        Vista por Defecto
                                    </Label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {(['grid', 'list'] as const).map((mode) => (
                                            <button
                                                key={mode}
                                                type="button"
                                                onClick={() => setData('layout_vista', mode)}
                                                className={`p-2.5 rounded-xl border text-left transition-all ${
                                                    data.layout_vista === mode
                                                        ? 'border-primary ring-2 ring-primary/20 bg-primary/5'
                                                        : 'border-border bg-background'
                                                }`}
                                            >
                                                <div className="font-semibold text-xs">
                                                    {mode === 'grid' ? 'Cuadrícula' : 'Lista Compacta'}
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'tienda' && (
                            <div className="space-y-4">
                                    <div className="grid gap-1.5">
                                        <Label htmlFor="nombre_empresa" className="text-xs font-semibold flex items-center justify-between">
                                            <span>Nombre de tu Tienda</span>
                                            <span className="flex items-center gap-1 text-[10px] font-semibold text-amber-600">
                                                <Lock className="h-3 w-3" /> Único
                                            </span>
                                        </Label>
                                        <Input
                                            id="nombre_empresa"
                                            value={empresa.nombre_empresa}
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
                                            value={data.celular}
                                            onChange={(e) => setData('celular', e.target.value)}
                                            placeholder="Ej: 71234567"
                                            className="h-9 text-xs"
                                        />
                                        {errors.celular && (
                                            <p className="text-[11px] text-destructive">{errors.celular}</p>
                                        )}
                                    </div>
                                    <div className="grid gap-1.5">
                                        <Label htmlFor="descripcion" className="text-xs font-semibold">
                                            Slogan / Descripción Corta
                                        </Label>
                                        <Input
                                            id="descripcion"
                                            value={data.descripcion}
                                            onChange={(e) => setData('descripcion', e.target.value)}
                                            placeholder="Ej: Envíos a todo el país"
                                            className="h-9 text-xs"
                                        />
                                        {errors.descripcion && (
                                            <p className="text-[11px] text-destructive">{errors.descripcion}</p>
                                        )}
                                    </div>
                                    <ImageUploadField
                                        label="Logo de la Tienda (opcional)"
                                        value={data.logo_url}
                                        empresaSlug={slug}
                                        onChange={(url) => setData('logo_url', url)}
                                    />

                                    {/* Redes Sociales del Footer */}
                                    <div className="space-y-2 pt-2 border-t">
                                        <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">
                                            Redes Sociales (Footer)
                                        </Label>
                                        <Input
                                            value={data.storefront_config.social?.instagram || ''}
                                            onChange={(e) =>
                                                setData('storefront_config', {
                                                    ...data.storefront_config,
                                                    social: {
                                                        ...data.storefront_config.social,
                                                        instagram: e.target.value,
                                                    },
                                                })
                                            }
                                            placeholder="URL de Instagram (https://instagram.com/...)"
                                            className="h-8 text-xs"
                                        />
                                        <Input
                                            value={data.storefront_config.social?.facebook || ''}
                                            onChange={(e) =>
                                                setData('storefront_config', {
                                                    ...data.storefront_config,
                                                    social: {
                                                        ...data.storefront_config.social,
                                                        facebook: e.target.value,
                                                    },
                                                })
                                            }
                                            placeholder="URL de Facebook (https://facebook.com/...)"
                                            className="h-8 text-xs"
                                        />
                                        <Input
                                            value={data.storefront_config.social?.tiktok || ''}
                                            onChange={(e) =>
                                                setData('storefront_config', {
                                                    ...data.storefront_config,
                                                    social: {
                                                        ...data.storefront_config.social,
                                                        tiktok: e.target.value,
                                                    },
                                                })
                                            }
                                            placeholder="URL de TikTok (https://tiktok.com/@...)"
                                            className="h-8 text-xs"
                                        />
                                    </div>
                            </div>
                        )}

                        <div className="sticky bottom-0 pt-3 pb-1 bg-card border-t border-border">
                            <Button
                                type="submit"
                                disabled={processing}
                                className="w-full gap-2 font-semibold"
                            >
                                <Sparkles className="h-4 w-4" />
                                {processing ? 'Guardando cambios...' : 'Guardar y Publicar'}
                            </Button>
                            {recentlySuccessful && (
                                <p className="text-xs font-medium text-emerald-600 text-center mt-2">
                                    ✓ ¡Diseño actualizado correctamente!
                                </p>
                            )}
                        </div>
                    </form>
                </div>

                {/* PANEL DERECHO: VISTA PREVIA UNIFICADA */}
                <div className="flex-1 bg-slate-100/90 dark:bg-[#070D1F] flex flex-col p-4 md:p-6 overflow-hidden">
                    <div className="flex items-center justify-between pb-4">
                        <Badge variant="outline" className="bg-card gap-1.5 font-bold text-xs py-1 px-3">
                            <Eye className="h-3.5 w-3.5" />
                            Vista Previa en Vivo
                        </Badge>

                        <div className="flex items-center bg-card border rounded-xl p-1">
                            <button
                                type="button"
                                onClick={() => setPreviewDevice('desktop')}
                                className={`px-3 py-1 text-xs rounded-lg font-bold flex items-center gap-1.5 ${
                                    previewDevice === 'desktop'
                                        ? 'bg-primary text-primary-foreground'
                                        : 'text-muted-foreground'
                                }`}
                            >
                                <Monitor className="h-3.5 w-3.5" /> Escritorio
                            </button>
                            <button
                                type="button"
                                onClick={() => setPreviewDevice('mobile')}
                                className={`px-3 py-1 text-xs rounded-lg font-bold flex items-center gap-1.5 ${
                                    previewDevice === 'mobile'
                                        ? 'bg-primary text-primary-foreground'
                                        : 'text-muted-foreground'
                                }`}
                            >
                                <Smartphone className="h-3.5 w-3.5" /> Móvil
                            </button>
                        </div>
                    </div>

                    <div ref={previewContainerRef} className="flex-1 flex items-center justify-center overflow-auto">
                        <div
                            className={`transition-all duration-300 rounded-2xl shadow-2xl border border-border overflow-hidden bg-background ${
                                previewDevice === 'mobile'
                                    ? 'w-[375px] h-[720px] max-h-[85vh] ring-8 ring-slate-900/10'
                                    : 'w-full h-full max-h-[85vh]'
                            }`}
                        >
                            <div
                                className="h-full overflow-y-auto overflow-x-hidden"
                                style={
                                    previewDevice === 'desktop'
                                        ? {
                                              width: '1280px',
                                              height: `${100 / desktopScale}%`,
                                              transform: `scale(${desktopScale})`,
                                              transformOrigin: 'top left',
                                          }
                                        : undefined
                                }
                            >
                                <BackgroundPattern
                                    isMockup={true}
                                    variant={data.fondo_estilo}
                                    className={`min-h-full ${currentFont.fontClass}`}
                                >
                                    <StorefrontRenderer
                                        empresa={previewEmpresa}
                                        productos={previewProducts}
                                        storefrontConfig={data.storefront_config}
                                        accentHex={currentTheme.bgHex}
                                        layout={(data.layout_vista as 'grid' | 'list') || 'grid'}
                                        onLayoutChange={(next) => setData('layout_vista', next)}
                                        cartCount={0}
                                        searchQuery=""
                                        onSearchChange={() => {}}
                                        selectedTallaFilter="all"
                                        onTallaFilterChange={() => {}}
                                        recentlyAddedId={null}
                                        onOpenCart={() => {}}
                                        onOpenQuickView={() => {}}
                                        onQuickAdd={() => {}}
                                        isPreview={true}
                                    />
                                </BackgroundPattern>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
