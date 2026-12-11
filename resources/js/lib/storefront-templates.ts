import {
    createDefaultStorefrontConfig,
    type StorefrontConfig,
    type StorefrontDesign,
    type StorefrontPresetId,
    type StorefrontSection,
} from '@/components/storefront/types';

export interface StorefrontTemplateDefinition {
    id: StorefrontPresetId;
    name: string;
    badge: string;
    idealFor: string;
    description: string;
    tema_color: string;
    tipografia: string;
    fondo_estilo: string;
    layout_vista: 'grid' | 'list';
    design: StorefrontDesign;
    previewMeta: {
        bgHex: string;
        surfaceHex: string;
        textHex: string;
        accentHex: string;
        isDark: boolean;
        layoutType: 'split' | 'editorial' | 'menu' | 'bio' | 'tech' | 'luxury';
    };
    buildSections: (nombreEmpresa: string, descripcion?: string) => StorefrontSection[];
}

function getBaseSectionMap(nombreEmpresa: string, descripcion?: string) {
    const base = createDefaultStorefrontConfig(nombreEmpresa, descripcion);
    return Object.fromEntries(base.sections.map((s) => [s.type, s])) as Record<
        StorefrontSection['type'],
        StorefrontSection
    >;
}

export const STOREFRONT_TEMPLATES: StorefrontTemplateDefinition[] = [
    {
        id: 'base',
        name: 'Tienda Moderna',
        badge: 'Más Popular',
        idealFor: 'Todo tipo de negocios, regalos y bazar',
        description: 'Portada dividida con foto, categorías arriba en pestañas y tarjetas limpias.',
        tema_color: 'crimson',
        tipografia: 'jakarta',
        fondo_estilo: 'clean',
        layout_vista: 'grid',
        design: {
            customAccentHex: '',
            headerStyle: 'floating',
            heroVariant: 'split',
            catalogVariant: 'tabs',
            cardStyle: 'clean',
            imageAspect: '1:1',
            radiusStyle: 'soft',
            surfaceTone: 'auto',
            showFloatingWhatsapp: true,
        },
        previewMeta: {
            bgHex: '#ffffff',
            surfaceHex: '#f4f4f5',
            textHex: '#18181b',
            accentHex: '#E60012',
            isDark: false,
            layoutType: 'split',
        },
        buildSections: (nombre, desc) => {
            const map = getBaseSectionMap(nombre, desc);
            return [
                { ...map.announcement_bar, visible: false },
                { ...map.hero_banner, visible: true },
                { ...map.product_catalog, visible: true },
                { ...map.benefits_bar, visible: true },
                { ...map.store_info, visible: false },
                { ...map.promo_banner, visible: true },
            ];
        },
    },
    {
        id: 'boutique',
        name: 'Boutique Editorial',
        badge: 'Moda',
        idealFor: 'Ropa, calzado, carteras y joyería',
        description: 'Cabecera centrada, tipografía serif elegante y fotos verticales 4:5 tipo lookbook.',
        tema_color: 'slate',
        tipografia: 'playfair',
        fondo_estilo: 'clean',
        layout_vista: 'grid',
        design: {
            customAccentHex: '',
            headerStyle: 'centered',
            heroVariant: 'centered',
            catalogVariant: 'lookbook',
            cardStyle: 'clean',
            imageAspect: '4:5',
            radiusStyle: 'sharp',
            surfaceTone: 'light',
            showFloatingWhatsapp: true,
        },
        previewMeta: {
            bgHex: '#faf9f7',
            surfaceHex: '#f1efeb',
            textHex: '#18181b',
            accentHex: '#0f172a',
            isDark: false,
            layoutType: 'editorial',
        },
        buildSections: (nombre, desc) => {
            const map = getBaseSectionMap(nombre, desc);
            return [
                { ...map.announcement_bar, visible: true },
                {
                    ...map.hero_banner,
                    visible: true,
                    props: {
                        ...map.hero_banner.props,
                        badge: 'Editorial',
                        title: nombre,
                        subtitle: desc || 'Prendas seleccionadas con estilo propio y envíos a todo el país.',
                        ctaText: 'Ver colección',
                    },
                },
                {
                    ...map.product_catalog,
                    visible: true,
                    props: {
                        ...map.product_catalog.props,
                        title: 'Colección',
                        subtitle: 'Elige tu talla y color favorito.',
                        columns: 3,
                    },
                },
                { ...map.promo_banner, visible: true },
                { ...map.benefits_bar, visible: true },
                { ...map.store_info, visible: false },
            ];
        },
    },
    {
        id: 'gastro',
        name: 'Menú & Delivery',
        badge: 'Comida',
        idealFor: 'Restaurantes, cafeterías, snacks y repostería',
        description: 'Abre directo con horarios, pagos QR y carta horizontal rápida para pedir.',
        tema_color: 'amber',
        tipografia: 'outfit',
        fondo_estilo: 'clean',
        layout_vista: 'list',
        design: {
            customAccentHex: '',
            headerStyle: 'floating',
            heroVariant: 'compact',
            catalogVariant: 'menu',
            cardStyle: 'bordered',
            imageAspect: '4:3',
            radiusStyle: 'soft',
            surfaceTone: 'light',
            showFloatingWhatsapp: true,
        },
        previewMeta: {
            bgHex: '#fffdf9',
            surfaceHex: '#fef3c7',
            textHex: '#27272a',
            accentHex: '#f59e0b',
            isDark: false,
            layoutType: 'menu',
        },
        buildSections: (nombre, desc) => {
            const map = getBaseSectionMap(nombre, desc);
            return [
                { ...map.announcement_bar, visible: false },
                {
                    ...map.hero_banner,
                    visible: true,
                    props: {
                        ...map.hero_banner.props,
                        badge: 'Menú Digital',
                        title: nombre,
                        subtitle: desc || 'Pide directo desde nuestra carta y coordina tu entrega por WhatsApp.',
                        ctaText: 'Ver carta',
                    },
                },
                {
                    ...map.store_info,
                    visible: true,
                    props: {
                        ...map.store_info.props,
                        title: 'Horarios y Delivery',
                        schedule: 'Martes a Domingo • 11:30 a 22:30',
                        deliveryNote: 'Delivery propio y recojo en local',
                    },
                },
                {
                    ...map.product_catalog,
                    visible: true,
                    props: {
                        ...map.product_catalog.props,
                        title: 'Nuestra Carta',
                        subtitle: 'Elige tus favoritos y envíanos tu pedido al instante.',
                    },
                },
                { ...map.benefits_bar, visible: false },
                { ...map.promo_banner, visible: false },
            ];
        },
    },
    {
        id: 'bio',
        name: 'Catálogo Redes / TikTok',
        badge: 'Móvil First',
        idealFor: 'Emprendedores de TikTok, Instagram y WhatsApp',
        description: 'Perfil social centrado con logo grande, botones a tus redes y productos directos.',
        tema_color: 'rose',
        tipografia: 'poppins',
        fondo_estilo: 'mesh',
        layout_vista: 'grid',
        design: {
            customAccentHex: '',
            headerStyle: 'bio',
            heroVariant: 'compact',
            catalogVariant: 'tabs',
            cardStyle: 'elevated',
            imageAspect: '1:1',
            radiusStyle: 'pill',
            surfaceTone: 'light',
            showFloatingWhatsapp: true,
        },
        previewMeta: {
            bgHex: '#fff5f7',
            surfaceHex: '#ffffff',
            textHex: '#18181b',
            accentHex: '#f43f5e',
            isDark: false,
            layoutType: 'bio',
        },
        buildSections: (nombre, desc) => {
            const map = getBaseSectionMap(nombre, desc);
            return [
                { ...map.announcement_bar, visible: false },
                { ...map.hero_banner, visible: false },
                {
                    ...map.product_catalog,
                    visible: true,
                    props: {
                        ...map.product_catalog.props,
                        title: 'Mis Productos',
                        subtitle: 'Toca cualquier producto para pedirlo por WhatsApp.',
                        columns: 3,
                    },
                },
                { ...map.store_info, visible: true },
                { ...map.benefits_bar, visible: false },
                { ...map.promo_banner, visible: false },
            ];
        },
    },
    {
        id: 'tech',
        name: 'Vitrina Pro & Tech',
        badge: 'Catálogo Pro',
        idealFor: 'Tecnología, celulares, ferretería y repuestos',
        description: 'Buscador abierto arriba, garantía visible y tarjetas técnicas con stock claro.',
        tema_color: 'indigo',
        tipografia: 'inter',
        fondo_estilo: 'grid',
        layout_vista: 'grid',
        design: {
            customAccentHex: '',
            headerStyle: 'search',
            heroVariant: 'overlay',
            catalogVariant: 'tabs',
            cardStyle: 'bordered',
            imageAspect: '1:1',
            radiusStyle: 'soft',
            surfaceTone: 'auto',
            showFloatingWhatsapp: true,
        },
        previewMeta: {
            bgHex: '#f8fafc',
            surfaceHex: '#ffffff',
            textHex: '#0f172a',
            accentHex: '#6366f1',
            isDark: false,
            layoutType: 'tech',
        },
        buildSections: (nombre, desc) => {
            const map = getBaseSectionMap(nombre, desc);
            return [
                { ...map.announcement_bar, visible: false },
                { ...map.hero_banner, visible: true },
                {
                    ...map.benefits_bar,
                    visible: true,
                    props: {
                        ...map.benefits_bar.props,
                        heading: 'COMPRA SEGURA Y GARANTIZADA',
                        item1Label: 'Garantía Real',
                        item1Value: '100%',
                        item2Label: 'Stock Actualizado',
                        item2Value: 'En Línea',
                        item3Label: 'Asesoría Técnica',
                        item3Value: 'WhatsApp',
                        item4Label: 'Entregas Rápidas',
                        item4Value: 'Hoy',
                    },
                },
                {
                    ...map.product_catalog,
                    visible: true,
                    props: {
                        ...map.product_catalog.props,
                        title: 'Catálogo Técnico',
                        columns: 3,
                    },
                },
                { ...map.store_info, visible: true },
                { ...map.promo_banner, visible: false },
            ];
        },
    },
    {
        id: 'luxury',
        name: 'Noche & Exclusivo',
        badge: 'Premium Oscuro',
        idealFor: 'Perfumería, relojes, barbería y licores',
        description: 'Modo oscuro fijo de alto contraste con acentos dorados y tipografía de lujo.',
        tema_color: 'amber',
        tipografia: 'cinzel',
        fondo_estilo: 'clean',
        layout_vista: 'grid',
        design: {
            customAccentHex: '#C9A227',
            headerStyle: 'centered',
            heroVariant: 'overlay',
            catalogVariant: 'lookbook',
            cardStyle: 'bordered',
            imageAspect: '4:5',
            radiusStyle: 'sharp',
            surfaceTone: 'dark',
            showFloatingWhatsapp: true,
        },
        previewMeta: {
            bgHex: '#09090b',
            surfaceHex: '#18181b',
            textHex: '#fafafa',
            accentHex: '#C9A227',
            isDark: true,
            layoutType: 'luxury',
        },
        buildSections: (nombre, desc) => {
            const map = getBaseSectionMap(nombre, desc);
            return [
                { ...map.announcement_bar, visible: false },
                {
                    ...map.hero_banner,
                    visible: true,
                    props: {
                        ...map.hero_banner.props,
                        badge: 'Edición Exclusiva',
                        title: nombre,
                        subtitle: desc || 'Selección curada para quienes buscan distinción y calidad.',
                    },
                },
                {
                    ...map.product_catalog,
                    visible: true,
                    props: {
                        ...map.product_catalog.props,
                        title: 'Selección Privada',
                        columns: 3,
                    },
                },
                { ...map.store_info, visible: true },
                { ...map.benefits_bar, visible: false },
                { ...map.promo_banner, visible: false },
            ];
        },
    },
];

export function applyTemplateToStore(
    templateId: StorefrontPresetId,
    currentConfig: StorefrontConfig,
    nombreEmpresa: string,
    descripcion?: string,
): {
    tema_color: string;
    tipografia: string;
    fondo_estilo: string;
    layout_vista: 'grid' | 'list';
    storefront_config: StorefrontConfig;
} {
    const template =
        STOREFRONT_TEMPLATES.find((t) => t.id === templateId) || STOREFRONT_TEMPLATES[0];

    const existingSectionsByType = Object.fromEntries(
        (currentConfig.sections || []).map((s) => [s.type, s]),
    ) as Partial<Record<StorefrontSection['type'], StorefrontSection>>;

    const freshSections = template.buildSections(nombreEmpresa, descripcion).map((section) => {
        const prev = existingSectionsByType[section.type];
        if (!prev) return section;

        const preservedMedia: Record<string, string | number | boolean | undefined> = {};
        if (prev.props?.imageUrl) preservedMedia.imageUrl = prev.props.imageUrl;
        if (prev.props?.slide2ImageUrl) preservedMedia.slide2ImageUrl = prev.props.slide2ImageUrl;

        return {
            ...section,
            props: {
                ...section.props,
                ...preservedMedia,
            },
        };
    });

    return {
        tema_color: template.tema_color,
        tipografia: template.tipografia,
        fondo_estilo: template.fondo_estilo,
        layout_vista: template.layout_vista,
        storefront_config: {
            preset: template.id,
            design: { ...template.design },
            social: currentConfig.social || {},
            sections: freshSections,
        },
    };
}
