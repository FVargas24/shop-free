export interface ColorVariant {
    nombre: string;
    hex: string;
}

export interface Producto {
    id: number;
    nombre: string;
    categoria?: string | null;
    descripcion?: string | null;
    precio: number;
    precio_anterior?: number | null;
    stock: number | null;
    imagen: string | null;
    tallas?: string[] | null;
    colores?: ColorVariant[] | null;
    empresa?: {
        nombre_empresa: string;
    };
}

export type StorefrontPresetId =
    | 'base'
    | 'minimal'
    | 'boutique'
    | 'gastro'
    | 'bio'
    | 'tech'
    | 'luxury';

export type StorefrontSectionType =
    | 'announcement_bar'
    | 'hero_banner'
    | 'benefits_bar'
    | 'product_catalog'
    | 'promo_banner'
    | 'store_info';

export interface StorefrontDesign {
    customAccentHex?: string;
    headerStyle?: 'classic' | 'floating' | 'centered' | 'search' | 'bio';
    heroVariant?: 'overlay' | 'split' | 'centered' | 'compact';
    catalogVariant?: 'tabs' | 'sidebar' | 'menu' | 'lookbook';
    cardStyle?: 'clean' | 'bordered' | 'elevated';
    imageAspect?: '1:1' | '4:5' | '4:3';
    radiusStyle?: 'sharp' | 'soft' | 'pill';
    surfaceTone?: 'auto' | 'light' | 'dark';
    showFloatingWhatsapp?: boolean;
}

export interface StorefrontSection {
    id: string;
    type: StorefrontSectionType;
    visible: boolean;
    props: Record<string, string | number | boolean | undefined>;
}

export interface StorefrontSocial {
    instagram?: string;
    facebook?: string;
    tiktok?: string;
}

export interface StorefrontConfig {
    preset: StorefrontPresetId;
    design?: StorefrontDesign;
    social?: StorefrontSocial;
    sections: StorefrontSection[];
}

export interface Empresa {
    id: number;
    nombre_empresa: string;
    slug: string;
    celular?: string;
    descripcion?: string;
    tema_color?: string;
    fondo_estilo?: string;
    tipografia?: string;
    layout_vista?: string;
    banner_url?: string;
    logo_url?: string;
    storefront_config?: StorefrontConfig | null;
}

export interface CartItem extends Producto {
    cartKey: string;
    selectedTalla?: string;
    selectedColor?: ColorVariant;
    cantidad: number;
}

export interface CountryConfig {
    name: string;
    code: string;
    dial: string;
    flag: string;
    length: number;
    validPrefixes?: string[];
}

export const COUNTRIES: CountryConfig[] = [
    { name: 'Bolivia', code: 'BO', dial: '+591', flag: '🇧🇴', length: 8, validPrefixes: ['5', '6', '7'] },
    { name: 'Perú', code: 'PE', dial: '+51', flag: '🇵🇪', length: 9, validPrefixes: ['9'] },
    { name: 'Argentina', code: 'AR', dial: '+54', flag: '🇦🇷', length: 10 },
    { name: 'Chile', code: 'CL', dial: '+56', flag: '🇨🇱', length: 9 },
    { name: 'Colombia', code: 'CO', dial: '+57', flag: '🇨🇴', length: 10, validPrefixes: ['3'] },
    { name: 'Ecuador', code: 'EC', dial: '+593', flag: '🇪🇨', length: 9, validPrefixes: ['9'] },
    { name: 'México', code: 'MX', dial: '+52', flag: '🇲🇽', length: 10 },
    { name: 'Paraguay', code: 'PY', dial: '+595', flag: '🇵🇾', length: 9 },
    { name: 'Uruguay', code: 'UY', dial: '+598', flag: '🇺🇾', length: 8 },
    { name: 'Brasil', code: 'BR', dial: '+55', flag: '🇧🇷', length: 11 },
    { name: 'Estados Unidos', code: 'US', dial: '+1', flag: '🇺🇸', length: 10 },
    { name: 'España', code: 'ES', dial: '+34', flag: '🇪🇸', length: 9 },
];

export const DEPARTAMENTOS_BOLIVIA = [
    'Santa Cruz',
    'La Paz',
    'Cochabamba',
    'Chuquisaca',
    'Oruro',
    'Potosí',
    'Tarija',
    'Beni',
    'Pando',
];

export const DEFAULT_STOREFRONT_DESIGN: StorefrontDesign = {
    customAccentHex: '',
    headerStyle: 'classic',
    heroVariant: 'split',
    catalogVariant: 'tabs',
    cardStyle: 'clean',
    imageAspect: '1:1',
    radiusStyle: 'soft',
    surfaceTone: 'auto',
    showFloatingWhatsapp: true,
};

export function createDefaultStorefrontConfig(nombreEmpresa = 'Mi Tienda', descripcion = ''): StorefrontConfig {
    return {
        preset: 'base',
        design: { ...DEFAULT_STOREFRONT_DESIGN },
        sections: [
            {
                id: 'announcement',
                type: 'announcement_bar',
                visible: false,
                props: {
                    text: 'Envíos a todo el país • Atención directa por WhatsApp',
                    ctaText: 'Ver catálogo',
                },
            },
            {
                id: 'hero',
                type: 'hero_banner',
                visible: true,
                props: {
                    badge: 'Nueva Colección',
                    title: `Bienvenido a ${nombreEmpresa}`,
                    subtitle: descripcion || 'Diseño minimalista, calidad y precios increíbles para tu día a día.',
                    ctaText: 'Explorar catálogo',
                    imageUrl: '',
                    slide2Title: 'Productos Destacados',
                    slide2Subtitle: 'Calidad y estilo pensados para cada momento.',
                    slide2ImageUrl: '',
                },
            },
            {
                id: 'benefits',
                type: 'benefits_bar',
                visible: true,
                props: {
                    heading: 'DISEÑO PARA TU DÍA A DÍA',
                    item1Label: 'Envíos Nacionales',
                    item1Value: '24 - 48h',
                    item2Label: 'Productos Originales',
                    item2Value: '100%',
                    item3Label: 'Atención Directa',
                    item3Value: 'WhatsApp',
                    item4Label: 'Clientes Felices',
                    item4Value: '1,000+',
                },
            },
            {
                id: 'info',
                type: 'store_info',
                visible: false,
                props: {
                    title: 'Información y Atención',
                    schedule: 'Lunes a Sábado • 09:00 a 20:00',
                    address: 'Atención online y envíos a domicilio',
                    paymentMethods: 'QR, Transferencia y Efectivo',
                    deliveryNote: 'Coordinación inmediata por WhatsApp',
                },
            },
            {
                id: 'promo',
                type: 'promo_banner',
                visible: true,
                props: {
                    eyebrow: 'Colección Destacada',
                    title: 'NUEVA TEMPORADA',
                    subtitle: 'Descubre nuestra selección especial de productos minimalistas con el mejor precio.',
                    ctaText: 'Ver más',
                    imageUrl: '',
                },
            },
            {
                id: 'catalog',
                type: 'product_catalog',
                visible: true,
                props: {
                    title: 'Catálogo',
                    subtitle: 'Explora todos nuestros productos disponibles.',
                    columns: 3,
                    showSearch: true,
                    showFilters: true,
                },
            },
        ],
    };
}
