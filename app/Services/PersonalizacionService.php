<?php

namespace App\Services;

use App\Models\Empresa;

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
                    'visible' => true,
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
                        'ctaText' => 'Explorar productos',
                        'imageUrl' => $empresa?->banner_url ?: '',
                    ],
                ],
                [
                    'id' => 'benefits',
                    'type' => 'benefits_bar',
                    'visible' => true,
                    'props' => [
                        'item1' => 'Envíos a todo el país',
                        'item2' => 'Compra 100% Segura',
                        'item3' => 'Atención directa por WhatsApp',
                    ],
                ],
                [
                    'id' => 'catalog',
                    'type' => 'product_catalog',
                    'visible' => true,
                    'props' => [
                        'title' => 'Nuestros Productos',
                        'subtitle' => 'Selecciona tus favoritos y arma tu pedido en segundos.',
                        'columns' => 4,
                        'showSearch' => true,
                        'showFilters' => true,
                    ],
                ],
                [
                    'id' => 'promo',
                    'type' => 'promo_banner',
                    'visible' => false,
                    'props' => [
                        'title' => 'Ofertas Especiales',
                        'subtitle' => 'Descubre los productos más pedidos de la semana.',
                        'ctaText' => 'Pedir ahora',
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
}
