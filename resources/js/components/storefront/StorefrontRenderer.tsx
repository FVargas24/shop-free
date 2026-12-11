import { Pencil } from 'lucide-react';
import React, { useState } from 'react';

import { AnnouncementBar } from '@/components/storefront/AnnouncementBar';
import { BenefitsBar } from '@/components/storefront/BenefitsBar';
import { FloatingWhatsappButton } from '@/components/storefront/FloatingWhatsappButton';
import { HeroBanner } from '@/components/storefront/HeroBanner';
import { ProductCatalogSection } from '@/components/storefront/ProductCatalogSection';
import { PromoBanner } from '@/components/storefront/PromoBanner';
import { StoreFooter } from '@/components/storefront/StoreFooter';
import { StoreHeader } from '@/components/storefront/StoreHeader';
import { StoreInfoSection } from '@/components/storefront/StoreInfoSection';
import {
    createDefaultStorefrontConfig,
    type Empresa,
    type Producto,
    type StorefrontConfig,
    type StorefrontSection,
    type StorefrontSectionType,
} from '@/components/storefront/types';
import { resolveAccentHex } from '@/lib/theme-config';

export interface PreviewEditTarget {
    tab: 'plantillas' | 'diseno' | 'info';
    sectionId?: string;
}

interface StorefrontRendererProps {
    empresa: Empresa;
    productos: Producto[];
    storefrontConfig?: StorefrontConfig | null;
    accentHex: string;
    layout: 'grid' | 'list';
    onLayoutChange: (layout: 'grid' | 'list') => void;
    scrolled?: boolean;
    cartCount: number;
    searchQuery: string;
    onSearchChange: (value: string) => void;
    selectedTallaFilter: string;
    onTallaFilterChange: (talla: string) => void;
    recentlyAddedId: number | null;
    onOpenCart: () => void;
    onOpenQuickView: (producto: Producto) => void;
    onQuickAdd: (producto: Producto) => void;
    onEditTarget?: (target: PreviewEditTarget) => void;
    isPreview?: boolean;
}

const SECTION_EDIT_LABELS: Record<StorefrontSectionType, string> = {
    announcement_bar: 'Barra de Anuncio',
    hero_banner: 'Portada',
    benefits_bar: 'Beneficios',
    promo_banner: 'Banner Promocional',
    product_catalog: 'Catálogo',
    store_info: 'Horarios y Pagos',
};

const LIGHT_SURFACE_VARS: React.CSSProperties = {
    ['--background' as string]: 'hsl(0 0% 100%)',
    ['--foreground' as string]: 'hsl(240 10% 10%)',
    ['--card' as string]: 'hsl(0 0% 100%)',
    ['--card-foreground' as string]: 'hsl(240 10% 10%)',
    ['--muted' as string]: 'hsl(240 5% 95%)',
    ['--muted-foreground' as string]: 'hsl(240 4% 46%)',
    ['--border' as string]: 'hsl(240 6% 90%)',
};

const DARK_SURFACE_VARS: React.CSSProperties = {
    ['--background' as string]: 'hsl(240 10% 5%)',
    ['--foreground' as string]: 'hsl(0 0% 96%)',
    ['--card' as string]: 'hsl(240 10% 8%)',
    ['--card-foreground' as string]: 'hsl(0 0% 96%)',
    ['--muted' as string]: 'hsl(240 6% 14%)',
    ['--muted-foreground' as string]: 'hsl(240 5% 65%)',
    ['--border' as string]: 'hsl(240 6% 18%)',
};

export function StorefrontRenderer({
    empresa,
    productos,
    storefrontConfig,
    accentHex,
    layout,
    onLayoutChange,
    scrolled = false,
    cartCount,
    searchQuery,
    onSearchChange,
    selectedTallaFilter,
    onTallaFilterChange,
    recentlyAddedId,
    onOpenCart,
    onOpenQuickView,
    onQuickAdd,
    onEditTarget,
    isPreview = false,
}: StorefrontRendererProps) {
    const [onlyOffers, setOnlyOffers] = useState(false);

    const resolvedConfig =
        storefrontConfig && storefrontConfig.sections?.length > 0
            ? storefrontConfig
            : createDefaultStorefrontConfig(empresa.nombre_empresa, empresa.descripcion);

    const design = resolvedConfig.design || {};
    const effectiveAccentHex = resolveAccentHex(empresa.tema_color, design) || accentHex;

    const hasOffers = productos.some(
        (p) =>
            p.precio_anterior !== null &&
            p.precio_anterior !== undefined &&
            Number(p.precio_anterior) > Number(p.precio),
    );

    const announcementSection = resolvedConfig.sections.find(
        (s) => s.type === 'announcement_bar' && s.visible,
    );

    const bodySections = resolvedConfig.sections.filter(
        (s) => s.type !== 'announcement_bar' && s.visible,
    );

    const visibleSectionTypes = new Set(bodySections.map((s) => s.type));

    const wrapEditable = (
        label: string,
        target: PreviewEditTarget,
        children: React.ReactNode,
        key?: string,
    ) => {
        if (!isPreview || !onEditTarget) {
            return <React.Fragment key={key}>{children}</React.Fragment>;
        }

        return (
            <div key={key} className="group/edit relative">
                {children}
                <div className="pointer-events-none absolute inset-0 border-2 border-dashed border-transparent group-hover/edit:border-sky-500/70 transition-colors z-40" />
                <button
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        onEditTarget(target);
                    }}
                    className="opacity-0 group-hover/edit:opacity-100 focus:opacity-100 transition-opacity absolute top-2.5 right-3 z-50 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-bold shadow-md"
                >
                    <Pencil className="h-3 w-3" />
                    <span>Editar {label}</span>
                </button>
            </div>
        );
    };

    const renderSection = (section: StorefrontSection) => {
        const props = section.props || {};
        let node: React.ReactNode = null;

        switch (section.type) {
            case 'hero_banner':
                node = (
                    <HeroBanner
                        badge={props.badge as string | undefined}
                        title={props.title as string | undefined}
                        subtitle={props.subtitle as string | undefined}
                        ctaText={props.ctaText as string | undefined}
                        imageUrl={(props.imageUrl as string | undefined) || empresa.banner_url}
                        slide2Title={props.slide2Title as string | undefined}
                        slide2Subtitle={props.slide2Subtitle as string | undefined}
                        slide2ImageUrl={props.slide2ImageUrl as string | undefined}
                        hideText={Boolean(props.hideText)}
                        imageFit={(props.imageFit as 'cover' | 'contain') || 'cover'}
                        imagePosition={(props.imagePosition as 'center' | 'top' | 'bottom') || 'center'}
                        variant={design.heroVariant || 'overlay'}
                        radiusStyle={design.radiusStyle || 'soft'}
                        accentHex={effectiveAccentHex}
                        isPreview={isPreview}
                    />
                );
                break;

            case 'benefits_bar':
                node = (
                    <BenefitsBar
                        heading={props.heading as string | undefined}
                        item1Label={(props.item1Label || props.item1) as string | undefined}
                        item1Value={props.item1Value as string | undefined}
                        item2Label={(props.item2Label || props.item2) as string | undefined}
                        item2Value={props.item2Value as string | undefined}
                        item3Label={(props.item3Label || props.item3) as string | undefined}
                        item3Value={props.item3Value as string | undefined}
                        item4Label={props.item4Label as string | undefined}
                        item4Value={props.item4Value as string | undefined}
                        accentHex={effectiveAccentHex}
                    />
                );
                break;

            case 'store_info':
                node = (
                    <StoreInfoSection
                        title={props.title as string | undefined}
                        schedule={props.schedule as string | undefined}
                        address={props.address as string | undefined}
                        paymentMethods={props.paymentMethods as string | undefined}
                        deliveryNote={props.deliveryNote as string | undefined}
                        accentHex={effectiveAccentHex}
                        radiusStyle={design.radiusStyle || 'soft'}
                    />
                );
                break;

            case 'promo_banner':
                node = (
                    <PromoBanner
                        eyebrow={props.eyebrow as string | undefined}
                        title={props.title as string | undefined}
                        subtitle={props.subtitle as string | undefined}
                        ctaText={props.ctaText as string | undefined}
                        imageUrl={props.imageUrl as string | undefined}
                        hideText={Boolean(props.hideText)}
                        imageFit={(props.imageFit as 'cover' | 'contain') || 'cover'}
                        imagePosition={(props.imagePosition as 'center' | 'top' | 'bottom') || 'center'}
                        accentHex={effectiveAccentHex}
                        isPreview={isPreview}
                    />
                );
                break;

            case 'product_catalog':
                node = (
                    <ProductCatalogSection
                        empresa={empresa}
                        productos={productos}
                        title={props.title as string | undefined}
                        subtitle={props.subtitle as string | undefined}
                        columns={Number(props.columns) || 3}
                        showSearch={props.showSearch !== false}
                        showFilters={props.showFilters !== false}
                        variant={design.catalogVariant || 'tabs'}
                        cardStyle={design.cardStyle || 'clean'}
                        imageAspect={design.imageAspect || '1:1'}
                        radiusStyle={design.radiusStyle || 'soft'}
                        layout={layout}
                        onLayoutChange={onLayoutChange}
                        searchQuery={searchQuery}
                        onSearchChange={onSearchChange}
                        selectedTallaFilter={selectedTallaFilter}
                        onTallaFilterChange={onTallaFilterChange}
                        onlyOffers={onlyOffers}
                        onOnlyOffersChange={setOnlyOffers}
                        accentHex={effectiveAccentHex}
                        recentlyAddedId={recentlyAddedId}
                        onOpenQuickView={onOpenQuickView}
                        onQuickAdd={onQuickAdd}
                        isPreview={isPreview}
                    />
                );
                break;

            default:
                return null;
        }

        return wrapEditable(
            SECTION_EDIT_LABELS[section.type] || 'Sección',
            { tab: 'info', sectionId: section.id },
            node,
            section.id,
        );
    };

    const toneClass = design.surfaceTone === 'dark' ? 'dark text-foreground' : '';
    const toneStyle =
        design.surfaceTone === 'dark'
            ? DARK_SURFACE_VARS
            : design.surfaceTone === 'light'
              ? LIGHT_SURFACE_VARS
              : undefined;

    return (
        <div
            className={`min-h-full flex flex-col ${toneClass}`}
            style={toneStyle}
        >
            {announcementSection &&
                wrapEditable(
                    'Barra de Anuncio',
                    { tab: 'info', sectionId: announcementSection.id },
                    <AnnouncementBar
                        text={announcementSection.props?.text as string | undefined}
                        ctaText={announcementSection.props?.ctaText as string | undefined}
                        accentHex={effectiveAccentHex}
                        isPreview={isPreview}
                    />,
                )}

            {wrapEditable(
                'Menú Superior',
                { tab: 'diseno' },
                <StoreHeader
                    empresa={empresa}
                    accentHex={effectiveAccentHex}
                    scrolled={scrolled}
                    cartCount={cartCount}
                    searchQuery={searchQuery}
                    onSearchChange={onSearchChange}
                    onOpenCart={onOpenCart}
                    visibleSections={visibleSectionTypes}
                    hasOffers={hasOffers}
                    onlyOffersActive={onlyOffers}
                    onSelectOffers={setOnlyOffers}
                    headerStyle={design.headerStyle || 'floating'}
                    surfaceTone={design.surfaceTone || 'auto'}
                    social={resolvedConfig.social}
                    isPreview={isPreview}
                />,
            )}

            <main className="flex-1">{bodySections.map(renderSection)}</main>

            {wrapEditable(
                'Pie y Redes',
                { tab: 'info' },
                <StoreFooter
                    empresa={empresa}
                    social={resolvedConfig.social}
                    accentHex={effectiveAccentHex}
                    visibleSections={visibleSectionTypes}
                    isPreview={isPreview}
                />,
            )}

            {design.showFloatingWhatsapp !== false && (
                <FloatingWhatsappButton
                    celular={empresa.celular}
                    nombreEmpresa={empresa.nombre_empresa}
                    hasMobileCartBar={cartCount > 0}
                    isPreview={isPreview}
                />
            )}
        </div>
    );
}
