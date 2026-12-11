import { Head, useForm, usePage } from '@inertiajs/react';
import {
    ExternalLink,
    Eye,
    LayoutTemplate,
    Monitor,
    Palette,
    SlidersHorizontal,
    Smartphone,
    Sparkles,
    Store,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';

import { BackgroundPattern } from '@/components/catalog/background-pattern';
import { SectionEditor } from '@/components/personalizar/SectionEditor';
import { StoreDataControls } from '@/components/personalizar/StoreDataControls';
import { StyleControls } from '@/components/personalizar/StyleControls';
import { TemplateGallery } from '@/components/personalizar/TemplateGallery';
import {
    StorefrontRenderer,
    type PreviewEditTarget,
} from '@/components/storefront/StorefrontRenderer';
import {
    createDefaultStorefrontConfig,
    type Empresa,
    type Producto,
    type StorefrontConfig,
    type StorefrontDesign,
    type StorefrontPresetId,
} from '@/components/storefront/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { applyTemplateToStore } from '@/lib/storefront-templates';
import { FONT_THEMES, resolveAccentHex } from '@/lib/theme-config';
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
        categoria: 'Accesorios',
        descripcion: 'Acero inoxidable térmico con doble pared, mantiene frío o calor 12h.',
        precio: 85,
        precio_anterior: 110,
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
        categoria: 'Hogar',
        descripcion: 'Diseño modular compacto para mantener tu espacio limpio y ordenado.',
        precio: 120,
        stock: 6,
        imagen: null,
        tallas: ['Única'],
        colores: [{ nombre: 'Negro', hex: '#18181b' }],
    },
    {
        id: 3,
        nombre: 'Peluche Suave Colección',
        categoria: 'Regalos',
        descripcion: 'Edición especial ultra suave, ideal para obsequiar.',
        precio: 95,
        stock: 8,
        imagen: null,
        tallas: ['M'],
        colores: [{ nombre: 'Rosa', hex: '#f43f5e' }],
    },
    {
        id: 4,
        nombre: 'Set de Cuadernos Pastel',
        categoria: 'Accesorios',
        descripcion: 'Pack de 3 cuadernos A5 con hojas punteadas de 100g.',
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

    const [activeTab, setActiveTab] = useState<'plantillas' | 'estilo' | 'contenido' | 'datos'>('plantillas');
    const [focusedSectionId, setFocusedSectionId] = useState<string | null>(null);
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

    const updateDesign = (patchDesign: Partial<StorefrontDesign>) => {
        setData((prev) => ({
            ...prev,
            storefront_config: {
                ...prev.storefront_config,
                design: {
                    ...prev.storefront_config.design,
                    ...patchDesign,
                },
            },
        }));
    };

    const handleSelectTemplate = (templateId: StorefrontPresetId) => {
        const applied = applyTemplateToStore(
            templateId,
            data.storefront_config,
            empresa.nombre_empresa,
            data.descripcion,
        );

        setData((prev) => ({
            ...prev,
            tema_color: applied.tema_color,
            tipografia: applied.tipografia,
            fondo_estilo: applied.fondo_estilo,
            layout_vista: applied.layout_vista,
            storefront_config: applied.storefront_config,
        }));

        toast.success('Plantilla aplicada en vista previa', {
            description: 'Presiona "Guardar y Publicar" para que la vean tus clientes.',
        });
    };

    const handlePreviewEditTarget = (target: PreviewEditTarget) => {
        setActiveTab(target.tab);
        if (target.sectionId) {
            setFocusedSectionId(target.sectionId);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        patch(route('personalizar.update', { empresa: slug }), {
            preserveScroll: true,
            onSuccess: () => toast.success('Diseño actualizado y publicado correctamente'),
            onError: (errs) => {
                const firstKey = Object.keys(errs)[0];
                toast.error(errs[firstKey] || 'Revisa los campos con error antes de guardar.');
            },
        });
    };

    const activeAccentHex = resolveAccentHex(data.tema_color, data.storefront_config.design);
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

    const tabs = [
        { id: 'plantillas' as const, label: 'Plantillas', icon: LayoutTemplate },
        { id: 'estilo' as const, label: 'Estilo', icon: Palette },
        { id: 'contenido' as const, label: 'Contenido', icon: SlidersHorizontal },
        { id: 'datos' as const, label: 'Negocio', icon: Store },
    ];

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
                            Elige una plantilla lista o toca cualquier bloque en la vista previa para editarlo.
                        </p>
                    </div>

                    {/* 4 Pestañas claras */}
                    <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-muted">
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            const isActive = activeTab === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`py-2 px-1.5 rounded-lg text-[11px] font-bold flex flex-col sm:flex-row items-center justify-center gap-1 transition-all ${
                                        isActive
                                            ? 'bg-background text-foreground shadow-xs'
                                            : 'text-muted-foreground hover:text-foreground'
                                    }`}
                                >
                                    <Icon className="h-3.5 w-3.5 shrink-0" />
                                    <span className="truncate">{tab.label}</span>
                                </button>
                            );
                        })}
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {activeTab === 'plantillas' && (
                            <TemplateGallery
                                activePreset={data.storefront_config.preset || 'base'}
                                onSelectTemplate={handleSelectTemplate}
                            />
                        )}

                        {activeTab === 'estilo' && (
                            <StyleControls
                                temaColor={data.tema_color}
                                tipografia={data.tipografia}
                                fondoEstilo={data.fondo_estilo}
                                design={data.storefront_config.design || {}}
                                onTemaColorChange={(color) => setData('tema_color', color)}
                                onTipografiaChange={(font) => setData('tipografia', font)}
                                onFondoEstiloChange={(bg) => setData('fondo_estilo', bg)}
                                onDesignChange={updateDesign}
                            />
                        )}

                        {activeTab === 'contenido' && (
                            <SectionEditor
                                config={data.storefront_config}
                                empresaSlug={slug}
                                nombreEmpresa={empresa.nombre_empresa}
                                descripcion={data.descripcion}
                                focusedSectionId={focusedSectionId}
                                onChange={(next) => setData('storefront_config', next)}
                                onDesignChange={updateDesign}
                            />
                        )}

                        {activeTab === 'datos' && (
                            <StoreDataControls
                                nombreEmpresa={empresa.nombre_empresa}
                                slug={slug}
                                celular={data.celular}
                                descripcion={data.descripcion}
                                logoUrl={data.logo_url}
                                storefrontConfig={data.storefront_config}
                                errors={errors as Record<string, string>}
                                onCelularChange={(val) => setData('celular', val)}
                                onDescripcionChange={(val) => setData('descripcion', val)}
                                onLogoUrlChange={(url) => setData('logo_url', url)}
                                onDesignChange={updateDesign}
                                onSocialChange={(key, val) =>
                                    setData((prev) => ({
                                        ...prev,
                                        storefront_config: {
                                            ...prev.storefront_config,
                                            social: {
                                                ...prev.storefront_config.social,
                                                [key]: val,
                                            },
                                        },
                                    }))
                                }
                            />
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
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                        <div className="flex items-center gap-2">
                            <Badge variant="outline" className="bg-card gap-1.5 font-bold text-xs py-1 px-3">
                                <Eye className="h-3.5 w-3.5" />
                                Vista Previa en Vivo
                            </Badge>
                            <span className="hidden xl:inline text-[11px] text-muted-foreground">
                                Pasa el mouse por una sección para editarla
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            <a
                                href={`/${slug}`}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-card text-xs font-semibold text-foreground hover:bg-muted transition-colors"
                            >
                                <span>Ver tienda real</span>
                                <ExternalLink className="h-3.5 w-3.5" />
                            </a>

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
                                        accentHex={activeAccentHex}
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
                                        onEditTarget={handlePreviewEditTarget}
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
