import { Head, useForm, usePage } from '@inertiajs/react';
import {
    ExternalLink,
    Eye,
    LayoutTemplate,
    Monitor,
    Palette,
    Smartphone,
    Sparkles,
    Store,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';

import { BackgroundPattern } from '@/components/catalog/background-pattern';
import { SimpleInfoEditor } from '@/components/personalizar/SimpleInfoEditor';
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

type EditorTab = 'plantillas' | 'diseno' | 'info';

function resolveTabFromUrl(url: string): EditorTab {
    const query = url.split('?')[1] || '';
    const params = new URLSearchParams(query);
    return params.get('tab') === 'info' ? 'info' : 'plantillas';
}

export default function Personalizar({ empresa, storefrontConfig, productosMuestra }: Props) {
    const page = usePage();
    const { tenant } = page.props as { tenant?: { slug?: string } };
    const slug = tenant?.slug || empresa.slug;

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Personalizar Catálogo',
            href: `/${slug}/personalizar`,
        },
    ];

    const [activeTab, setActiveTab] = useState<EditorTab>(() => resolveTabFromUrl(page.url));
    const [focusedSectionId, setFocusedSectionId] = useState<string | null>(null);
    const [previewDevice, setPreviewDevice] = useState<'mobile' | 'desktop'>('desktop');
    const previewContainerRef = useRef<HTMLDivElement>(null);
    const [desktopScale, setDesktopScale] = useState(1);

    useEffect(() => {
        const nextTab = resolveTabFromUrl(page.url);
        if (nextTab === 'info') {
            setActiveTab('info');
        }
    }, [page.url]);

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
        { id: 'diseno' as const, label: 'Diseño', icon: Palette },
        { id: 'info' as const, label: 'Información', icon: Store },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Personalizar Mi Catálogo" />

            {/* Contenedor con altura fija al viewport: la vista previa nunca desaparece al hacer scroll */}
            <div className="flex flex-col md:flex-row h-[calc(100svh-4rem)] group-has-data-[collapsible=icon]/sidebar-wrapper:h-[calc(100svh-3rem)] overflow-hidden">
                {/* PANEL IZQUIERDO (abajo en móvil, izquierda en desktop): scroll independiente */}
                <form
                    onSubmit={handleSubmit}
                    className="order-2 md:order-1 flex-1 md:flex-none md:w-[360px] lg:w-[400px] md:shrink-0 md:border-r border-border bg-card flex flex-col min-h-0"
                >
                    <div className="p-4 pb-3 border-b border-border/70 space-y-3 shrink-0">
                        <div>
                            <div className="flex items-center gap-2">
                                <Sparkles className="h-4 w-4 text-primary" />
                                <h1 className="text-base font-bold tracking-tight">Personaliza tu Tienda</h1>
                            </div>
                            <p className="text-[11px] text-muted-foreground mt-0.5">
                                Elige una plantilla, ajusta colores o edita tus datos viendo todo en vivo.
                            </p>
                        </div>

                        <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-muted">
                            {tabs.map((tab) => {
                                const Icon = tab.icon;
                                const isActive = activeTab === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`py-2 px-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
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
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-5 min-h-0">
                        {activeTab === 'plantillas' && (
                            <TemplateGallery
                                activePreset={data.storefront_config.preset || 'base'}
                                onSelectTemplate={handleSelectTemplate}
                            />
                        )}

                        {activeTab === 'diseno' && (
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

                        {activeTab === 'info' && (
                            <SimpleInfoEditor
                                nombreEmpresa={empresa.nombre_empresa}
                                slug={slug}
                                celular={data.celular}
                                descripcion={data.descripcion}
                                logoUrl={data.logo_url}
                                config={data.storefront_config}
                                errors={errors as Record<string, string>}
                                focusedSectionId={focusedSectionId}
                                onCelularChange={(val) => setData('celular', val)}
                                onDescripcionChange={(val) => setData('descripcion', val)}
                                onLogoUrlChange={(url) => setData('logo_url', url)}
                                onConfigChange={(next) => setData('storefront_config', next)}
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
                    </div>

                    <div className="p-3.5 bg-card border-t border-border shrink-0">
                        <Button
                            type="submit"
                            disabled={processing}
                            className="w-full gap-2 font-semibold h-10 rounded-xl"
                        >
                            <Sparkles className="h-4 w-4" />
                            {processing ? 'Guardando cambios...' : 'Guardar y Publicar'}
                        </Button>
                        {recentlySuccessful && (
                            <p className="text-[11px] font-medium text-emerald-600 text-center mt-1.5">
                                ✓ ¡Diseño publicado correctamente!
                            </p>
                        )}
                    </div>
                </form>

                {/* PANEL DERECHO (arriba en móvil, derecha en desktop): SIEMPRE EN PANTALLA */}
                <div className="order-1 md:order-2 h-[38svh] md:h-full md:flex-1 shrink-0 bg-slate-100/90 dark:bg-[#070D1F] border-b md:border-b-0 border-border flex flex-col p-3 md:p-5 overflow-hidden">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 md:pb-3 shrink-0">
                        <div className="flex items-center gap-2">
                            <Badge variant="outline" className="bg-card gap-1.5 font-bold text-xs py-1 px-2.5">
                                <Eye className="h-3.5 w-3.5" />
                                Vista Previa
                            </Badge>
                            <span className="hidden xl:inline text-[11px] text-muted-foreground">
                                Toca cualquier bloque para editarlo
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            <a
                                href={`/${slug}`}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border border-border bg-card text-xs font-semibold text-foreground hover:bg-muted transition-colors"
                            >
                                <span className="hidden sm:inline">Ver tienda real</span>
                                <ExternalLink className="h-3.5 w-3.5" />
                            </a>

                            <div className="flex items-center bg-card border rounded-xl p-0.5">
                                <button
                                    type="button"
                                    onClick={() => setPreviewDevice('desktop')}
                                    className={`px-2.5 py-1 text-xs rounded-lg font-bold flex items-center gap-1 ${
                                        previewDevice === 'desktop'
                                            ? 'bg-primary text-primary-foreground'
                                            : 'text-muted-foreground'
                                    }`}
                                >
                                    <Monitor className="h-3.5 w-3.5" />
                                    <span className="hidden sm:inline">Escritorio</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setPreviewDevice('mobile')}
                                    className={`px-2.5 py-1 text-xs rounded-lg font-bold flex items-center gap-1 ${
                                        previewDevice === 'mobile'
                                            ? 'bg-primary text-primary-foreground'
                                            : 'text-muted-foreground'
                                    }`}
                                >
                                    <Smartphone className="h-3.5 w-3.5" />
                                    <span className="hidden sm:inline">Móvil</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div ref={previewContainerRef} className="flex-1 min-h-0 flex items-center justify-center overflow-hidden">
                        <div
                            className={`transition-all duration-300 rounded-2xl shadow-2xl border border-border overflow-hidden bg-background ${
                                previewDevice === 'mobile'
                                    ? 'w-[375px] max-w-full h-full ring-8 ring-slate-900/10'
                                    : 'w-full h-full'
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
