<?php

namespace App\Services;

use App\Models\Empresa;
use Illuminate\Http\UploadedFile;

class PersonalizacionService
{
    /**
     * Devuelve la configuración por defecto de la plantilla base para una tienda.
     */
    public function defaultStorefrontConfig(?Empresa $empresa = null): array
    {
        $nombre = $empresa?->nombre_empresa ?: 'Mi Tienda';
        $descripcion = $empresa?->descripcion ?: 'Diseño minimalista, calidad y precios increíbles para tu día a día.';

        return [
            'preset' => 'base',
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

        return [
            'preset' => $saved['preset'] ?? $defaults['preset'],
            'social' => $saved['social'] ?? [],
            'sections' => $saved['sections'],
        ];
    }

    /**
     * Actualiza la personalización visual y de secciones de la empresa.
     */
    public function actualizar(Empresa $empresa, array $data): Empresa
    {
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
}
