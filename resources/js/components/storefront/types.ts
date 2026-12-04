export interface ColorVariant {
    nombre: string;
    hex: string;
}

export interface Producto {
    id: number;
    nombre: string;
    precio: number;
    stock: number | null;
    imagen: string | null;
    tallas?: string[] | null;
    colores?: ColorVariant[] | null;
    empresa?: {
        nombre_empresa: string;
    };
}

export type StorefrontSectionType =
    | 'announcement_bar'
    | 'hero_banner'
    | 'benefits_bar'
    | 'product_catalog'
    | 'promo_banner';

export interface StorefrontSection {
    id: string;
    type: StorefrontSectionType;
    visible: boolean;
    props: Record<string, string | number | boolean | undefined>;
}

export interface StorefrontConfig {
    preset: 'miniso' | 'minimal' | 'boutique';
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

export function createDefaultStorefrontConfig(nombreEmpresa = 'Mi Tienda', descripcion = ''): StorefrontConfig {
    return {
        preset: 'miniso',
        sections: [
            {
                id: 'announcement',
                type: 'announcement_bar',
                visible: true,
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
                    ctaText: 'Explorar productos',
                    imageUrl: '',
                },
            },
            {
                id: 'benefits',
                type: 'benefits_bar',
                visible: true,
                props: {
                    item1: 'Envíos a todo el país',
                    item2: 'Compra 100% Segura',
                    item3: 'Atención directa por WhatsApp',
                },
            },
            {
                id: 'catalog',
                type: 'product_catalog',
                visible: true,
                props: {
                    title: 'Nuestros Productos',
                    subtitle: 'Selecciona tus favoritos y arma tu pedido en segundos.',
                    columns: 4,
                    showSearch: true,
                    showFilters: true,
                },
            },
            {
                id: 'promo',
                type: 'promo_banner',
                visible: false,
                props: {
                    title: 'Ofertas Especiales',
                    subtitle: 'Descubre los productos más pedidos de la semana.',
                    ctaText: 'Pedir ahora',
                },
            },
        ],
    };
}
