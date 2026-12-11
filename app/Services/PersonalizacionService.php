<?php

namespace App\Services;

use App\Models\Empresa;
use Illuminate\Http\UploadedFile;

class PersonalizacionService
{
    public function defaultDesign(): array
    {
        return [
            'customAccentHex' => '',
            'headerStyle' => 'classic',
            'heroVariant' => 'split',
            'catalogVariant' => 'tabs',
            'cardStyle' => 'clean',
            'imageAspect' => '1:1',
            'radiusStyle' => 'soft',
            'surfaceTone' => 'auto',
            'showFloatingWhatsapp' => true,
        ];
    }

    /**
     * Devuelve la configuración por defecto de la plantilla base para una tienda.
     */
    public function defaultStorefrontConfig(?Empresa $empresa = null): array
    {
        $nombre = $empresa?->nombre_empresa ?: 'Mi Tienda';
        $descripcion = $empresa?->descripcion ?: 'Diseño minimalista, calidad y precios increíbles para tu día a día.';

        return [
            'preset' => 'base',
            'design' => $this->defaultDesign(),
            'sections' => [
                [
                    'id' => 'announcement',
                    'type' => 'announcement_bar',
                    'visible' => false,
                    'props' => [
                        'text' => 'Envíos a todo el país • Atención directa por WhatsApp',
                        'ctaText' => 'Ver catálogo',
                    ],
                ],
                [
                    'id' => 'hero',
                    'type' => 'hero_banner',
                    'visible' => true,
                    'props' => [
                        'badge' => 'Nueva Colección',
                        'title' => "Bienvenido a {$nombre}",
                        'subtitle' => $descripcion,
                        'ctaText' => 'Explorar catálogo',
                        'imageUrl' => $empresa?->banner_url ?: '',
                        'slide2Title' => 'Productos Destacados',
                        'slide2Subtitle' => 'Calidad y estilo pensados para cada momento.',
                        'slide2ImageUrl' => '',
                    ],
                ],
                [
                    'id' => 'benefits',
                    'type' => 'benefits_bar',
                    'visible' => true,
                    'props' => [
                        'heading' => 'DISEÑO PARA TU DÍA A DÍA',
                        'item1Label' => 'Envíos Nacionales',
                        'item1Value' => '24 - 48h',
                        'item2Label' => 'Productos Originales',
                        'item2Value' => '100%',
                        'item3Label' => 'Atención Directa',
                        'item3Value' => 'WhatsApp',
                        'item4Label' => 'Clientes Felices',
                        'item4Value' => '1,000+',
                    ],
                ],
                [
                    'id' => 'info',
                    'type' => 'store_info',
                    'visible' => false,
                    'props' => [
                        'title' => 'Información y Atención',
                        'schedule' => 'Lunes a Sábado • 09:00 a 20:00',
                        'address' => 'Atención online y envíos a domicilio',
                        'paymentMethods' => 'QR, Transferencia y Efectivo',
                        'deliveryNote' => 'Coordinación inmediata por WhatsApp',
                    ],
                ],
                [
                    'id' => 'promo',
                    'type' => 'promo_banner',
                    'visible' => true,
                    'props' => [
                        'eyebrow' => 'Colección Destacada',
                        'title' => 'NUEVA TEMPORADA',
                        'subtitle' => 'Descubre nuestra selección especial de productos minimalistas con el mejor precio.',
                        'ctaText' => 'Ver más',
                        'imageUrl' => '',
                    ],
                ],
                [
                    'id' => 'catalog',
                    'type' => 'product_catalog',
                    'visible' => true,
                    'props' => [
                        'title' => 'Catálogo',
                        'subtitle' => 'Explora todos nuestros productos disponibles.',
                        'columns' => 3,
                        'showSearch' => true,
                        'showFilters' => true,
                    ],
                ],
            ],
        ];
    }

    /**
     * Combina la configuración guardada con los valores por defecto.
     */
    public function resolveConfig(Empresa $empresa): array
    {
        $defaults = $this->defaultStorefrontConfig($empresa);
        $saved = $empresa->storefront_config;

        if (! is_array($saved) || empty($saved['sections'])) {
            return $defaults;
        }

        $savedSections = $saved['sections'];
        $existingTypes = array_column($savedSections, 'type');

        foreach ($defaults['sections'] as $defaultSection) {
            if (! in_array($defaultSection['type'], $existingTypes, true)) {
                $defaultSection['visible'] = false;
                $savedSections[] = $defaultSection;
            }
        }

        return [
            'preset' => $saved['preset'] ?? $defaults['preset'],
            'design' => array_merge($defaults['design'], is_array($saved['design'] ?? null) ? $saved['design'] : []),
            'social' => $saved['social'] ?? [],
            'sections' => $savedSections,
        ];
    }

    /**
     * Genera la configuración inicial de la tienda según el rubro elegido en el registro.
     */
    public function initialSetupForBusinessType(string $tipo, string $nombreEmpresa): array
    {
        $tipoLower = mb_strtolower($tipo);
        $baseConfig = $this->defaultStorefrontConfig();

        foreach ($baseConfig['sections'] as &$section) {
            if ($section['type'] === 'hero_banner') {
                $section['props']['title'] = "Bienvenido a {$nombreEmpresa}";
            }
        }
        unset($section);

        if (str_contains($tipoLower, 'restaurante') || str_contains($tipoLower, 'comida') || str_contains($tipoLower, 'cafetería')) {
            return $this->buildGastroSetup($baseConfig, $nombreEmpresa);
        }

        if (str_contains($tipoLower, 'ropa') || str_contains($tipoLower, 'moda')) {
            return $this->buildBoutiqueSetup($baseConfig, $nombreEmpresa);
        }

        if (str_contains($tipoLower, 'tecnología') || str_contains($tipoLower, 'ferretería') || str_contains($tipoLower, 'servicios técnicos')) {
            return $this->buildTechSetup($baseConfig);
        }

        if (str_contains($tipoLower, 'salud') || str_contains($tipoLower, 'belleza') || str_contains($tipoLower, 'barbería')) {
            return $this->buildLuxurySetup($baseConfig, $nombreEmpresa);
        }

        return [
            'tema_color' => 'crimson',
            'tipografia' => 'jakarta',
            'fondo_estilo' => 'clean',
            'layout_vista' => 'grid',
            'storefront_config' => $baseConfig,
        ];
    }

    /**
     * Actualiza la personalización visual y de secciones de la empresa.
     */
    public function actualizar(Empresa $empresa, array $data): Empresa
    {
        if (array_key_exists('celular', $data) && $data['celular'] === null) {
            $data['celular'] = '';
        }

        $empresa->update($data);

        return $empresa->fresh();
    }

    /**
     * Almacena una imagen de personalización en el disco público y devuelve su URL relativa.
     */
    public function guardarImagen(Empresa $empresa, UploadedFile $archivo): string
    {
        $path = $archivo->store("personalizacion/{$empresa->id}", 'public');

        return '/storage/' . $path;
    }

    private function buildGastroSetup(array $config, string $nombreEmpresa): array
    {
        $config['preset'] = 'gastro';
        $config['design'] = array_merge($config['design'], [
            'headerStyle' => 'classic',
            'heroVariant' => 'compact',
            'catalogVariant' => 'menu',
            'cardStyle' => 'bordered',
            'imageAspect' => '4:3',
            'radiusStyle' => 'soft',
            'surfaceTone' => 'light',
        ]);

        foreach ($config['sections'] as &$section) {
            if ($section['type'] === 'hero_banner') {
                $section['props']['badge'] = 'Menú del Día';
                $section['props']['title'] = $nombreEmpresa;
                $section['props']['subtitle'] = 'Pide directo desde nuestra carta digital y coordina tu entrega por WhatsApp.';
                $section['props']['ctaText'] = 'Ver menú';
            } elseif ($section['type'] === 'store_info') {
                $section['visible'] = true;
                $section['props']['schedule'] = 'Martes a Domingo • 11:30 a 22:30';
                $section['props']['deliveryNote'] = 'Delivery propio y recojo en local';
            } elseif ($section['type'] === 'benefits_bar' || $section['type'] === 'promo_banner') {
                $section['visible'] = false;
            } elseif ($section['type'] === 'product_catalog') {
                $section['props']['title'] = 'Nuestra Carta';
                $section['props']['subtitle'] = 'Elige tus favoritos y envíanos tu pedido al instante.';
            }
        }
        unset($section);

        return [
            'tema_color' => 'amber',
            'tipografia' => 'outfit',
            'fondo_estilo' => 'clean',
            'layout_vista' => 'list',
            'storefront_config' => $config,
        ];
    }

    private function buildBoutiqueSetup(array $config, string $nombreEmpresa): array
    {
        $config['preset'] = 'boutique';
        $config['design'] = array_merge($config['design'], [
            'headerStyle' => 'centered',
            'heroVariant' => 'centered',
            'catalogVariant' => 'lookbook',
            'cardStyle' => 'clean',
            'imageAspect' => '4:5',
            'radiusStyle' => 'sharp',
            'surfaceTone' => 'light',
        ]);

        foreach ($config['sections'] as &$section) {
            if ($section['type'] === 'hero_banner') {
                $section['props']['badge'] = 'Editorial';
                $section['props']['title'] = $nombreEmpresa;
                $section['props']['subtitle'] = 'Prendas seleccionadas con estilo propio y envíos a todo el país.';
            }
        }
        unset($section);

        return [
            'tema_color' => 'slate',
            'tipografia' => 'playfair',
            'fondo_estilo' => 'clean',
            'layout_vista' => 'grid',
            'storefront_config' => $config,
        ];
    }

    private function buildTechSetup(array $config): array
    {
        $config['preset'] = 'tech';
        $config['design'] = array_merge($config['design'], [
            'headerStyle' => 'search',
            'heroVariant' => 'overlay',
            'catalogVariant' => 'tabs',
            'cardStyle' => 'bordered',
            'imageAspect' => '1:1',
            'radiusStyle' => 'soft',
            'surfaceTone' => 'auto',
        ]);

        return [
            'tema_color' => 'indigo',
            'tipografia' => 'inter',
            'fondo_estilo' => 'grid',
            'layout_vista' => 'grid',
            'storefront_config' => $config,
        ];
    }

    private function buildLuxurySetup(array $config, string $nombreEmpresa): array
    {
        $config['preset'] = 'luxury';
        $config['design'] = array_merge($config['design'], [
            'customAccentHex' => '#C9A227',
            'headerStyle' => 'centered',
            'heroVariant' => 'overlay',
            'catalogVariant' => 'lookbook',
            'cardStyle' => 'bordered',
            'imageAspect' => '4:5',
            'radiusStyle' => 'sharp',
            'surfaceTone' => 'dark',
        ]);

        foreach ($config['sections'] as &$section) {
            if ($section['type'] === 'hero_banner') {
                $section['props']['badge'] = 'Edición Exclusiva';
                $section['props']['title'] = $nombreEmpresa;
            }
        }
        unset($section);

        return [
            'tema_color' => 'amber',
            'tipografia' => 'cinzel',
            'fondo_estilo' => 'clean',
            'layout_vista' => 'grid',
            'storefront_config' => $config,
        ];
    }
}
