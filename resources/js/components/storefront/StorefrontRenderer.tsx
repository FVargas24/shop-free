import { AnnouncementBar } from '@/components/storefront/AnnouncementBar';
import { BenefitsBar } from '@/components/storefront/BenefitsBar';
import { HeroBanner } from '@/components/storefront/HeroBanner';
import { ProductCatalogSection } from '@/components/storefront/ProductCatalogSection';
import { PromoBanner } from '@/components/storefront/PromoBanner';
import { StoreFooter } from '@/components/storefront/StoreFooter';
import { StoreHeader } from '@/components/storefront/StoreHeader';
import {
    createDefaultStorefrontConfig,
    type Empresa,
    type Producto,
    type StorefrontConfig,
    type StorefrontSection,
} from '@/components/storefront/types';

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
    isPreview?: boolean;
}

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
    isPreview = false,
}: StorefrontRendererProps) {
    const resolvedConfig =
        storefrontConfig && storefrontConfig.sections?.length > 0
            ? storefrontConfig
            : createDefaultStorefrontConfig(empresa.nombre_empresa, empresa.descripcion);

    const announcementSection = resolvedConfig.sections.find(
        (s) => s.type === 'announcement_bar' && s.visible,
    );

    const bodySections = resolvedConfig.sections.filter(
        (s) => s.type !== 'announcement_bar' && s.visible,
    );

    const visibleSectionTypes = new Set(bodySections.map((s) => s.type));

    const renderSection = (section: StorefrontSection) => {
        const props = section.props || {};

        switch (section.type) {
            case 'hero_banner':
                return (
                    <HeroBanner
                        key={section.id}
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
                        accentHex={accentHex}
                        isPreview={isPreview}
                    />
                );

            case 'benefits_bar':
                return (
                    <BenefitsBar
                        key={section.id}
                        heading={props.heading as string | undefined}
                        item1Label={(props.item1Label || props.item1) as string | undefined}
                        item1Value={props.item1Value as string | undefined}
                        item2Label={(props.item2Label || props.item2) as string | undefined}
                        item2Value={props.item2Value as string | undefined}
                        item3Label={(props.item3Label || props.item3) as string | undefined}
                        item3Value={props.item3Value as string | undefined}
                        item4Label={props.item4Label as string | undefined}
                        item4Value={props.item4Value as string | undefined}
                        accentHex={accentHex}
                    />
                );

            case 'promo_banner':
                return (
                    <PromoBanner
                        key={section.id}
                        eyebrow={props.eyebrow as string | undefined}
                        title={props.title as string | undefined}
                        subtitle={props.subtitle as string | undefined}
                        ctaText={props.ctaText as string | undefined}
                        imageUrl={props.imageUrl as string | undefined}
                        pill1={props.pill1 as string | undefined}
                        pill2={props.pill2 as string | undefined}
                        pill3={props.pill3 as string | undefined}
                        pill4={props.pill4 as string | undefined}
                        hideText={Boolean(props.hideText)}
                        imageFit={(props.imageFit as 'cover' | 'contain') || 'cover'}
                        imagePosition={(props.imagePosition as 'center' | 'top' | 'bottom') || 'center'}
                        accentHex={accentHex}
                        isPreview={isPreview}
                    />
                );

            case 'product_catalog':
                return (
                    <ProductCatalogSection
                        key={section.id}
                        empresa={empresa}
                        productos={productos}
                        title={props.title as string | undefined}
                        subtitle={props.subtitle as string | undefined}
                        columns={Number(props.columns) || 3}
                        showSearch={props.showSearch !== false}
                        showFilters={props.showFilters !== false}
                        layout={layout}
                        onLayoutChange={onLayoutChange}
                        searchQuery={searchQuery}
                        onSearchChange={onSearchChange}
                        selectedTallaFilter={selectedTallaFilter}
                        onTallaFilterChange={onTallaFilterChange}
                        accentHex={accentHex}
                        recentlyAddedId={recentlyAddedId}
                        onOpenQuickView={onOpenQuickView}
                        onQuickAdd={onQuickAdd}
                        isPreview={isPreview}
                    />
                );

            default:
                return null;
        }
    };

    return (
        <div className="min-h-full flex flex-col">
            {announcementSection && (
                <AnnouncementBar
                    text={announcementSection.props?.text as string | undefined}
                    ctaText={announcementSection.props?.ctaText as string | undefined}
                    accentHex={accentHex}
                    isPreview={isPreview}
                />
            )}

            <StoreHeader
                empresa={empresa}
                accentHex={accentHex}
                scrolled={scrolled}
                cartCount={cartCount}
                searchQuery={searchQuery}
                onSearchChange={onSearchChange}
                onOpenCart={onOpenCart}
                visibleSections={visibleSectionTypes}
                isPreview={isPreview}
            />

            <main className="flex-1">{bodySections.map(renderSection)}</main>

            <StoreFooter
                empresa={empresa}
                social={resolvedConfig.social}
                accentHex={accentHex}
                visibleSections={visibleSectionTypes}
                isPreview={isPreview}
            />
        </div>
    );
}
