<?php

use App\Models\Empresa;
use App\Models\Producto;
use App\Models\User;

test('dueño puede guardar plantillas, tokens de diseño personalizados y sección store_info', function () {
    $owner = User::factory()->create();
    $empresa = Empresa::create([
        'user_id' => $owner->id,
        'nombre_empresa' => 'Boutique Test',
        'slug' => 'boutique-test',
        'celular' => '71234567',
        'tipo' => 'Tienda de Ropa / Moda / Accesorios',
    ]);

    $presets = ['boutique', 'gastro', 'bio', 'tech', 'luxury'];

    foreach ($presets as $preset) {
        $payload = [
            'celular' => '71234567',
            'descripcion' => 'Catálogo actualizado',
            'tema_color' => 'amber',
            'fondo_estilo' => 'clean',
            'tipografia' => 'playfair',
            'layout_vista' => 'grid',
            'logo_url' => '',
            'storefront_config' => [
                'preset' => $preset,
                'design' => [
                    'customAccentHex' => '#C9A227',
                    'headerStyle' => 'floating',
                    'heroVariant' => 'split',
                    'catalogVariant' => 'lookbook',
                    'cardStyle' => 'bordered',
                    'imageAspect' => '4:5',
                    'radiusStyle' => 'sharp',
                    'surfaceTone' => 'dark',
                    'showFloatingWhatsapp' => true,
                ],
                'social' => [
                    'instagram' => 'https://instagram.com/boutique',
                ],
                'sections' => [
                    [
                        'id' => 'hero',
                        'type' => 'hero_banner',
                        'visible' => true,
                        'props' => ['title' => 'Bienvenido'],
                    ],
                    [
                        'id' => 'info',
                        'type' => 'store_info',
                        'visible' => true,
                        'props' => [
                            'title' => 'Horarios y Pagos',
                            'schedule' => 'Lun a Vie 9-18',
                            'paymentMethods' => 'QR y Efectivo',
                        ],
                    ],
                    [
                        'id' => 'catalog',
                        'type' => 'product_catalog',
                        'visible' => true,
                        'props' => ['title' => 'Catálogo', 'columns' => 3],
                    ],
                ],
            ],
        ];

        $this->actingAs($owner)
            ->patch(route('personalizar.update', ['empresa' => $empresa->slug]), $payload)
            ->assertSessionHasNoErrors();

        $fresh = $empresa->fresh();
        expect($fresh->storefront_config['preset'])->toBe($preset);
        expect($fresh->storefront_config['design']['customAccentHex'])->toBe('#C9A227');
        expect($fresh->storefront_config['sections'][1]['type'])->toBe('store_info');
    }
});

test('productos soportan categoria, descripcion y precio_anterior manteniendo límite de 6 productos', function () {
    $owner = User::factory()->create();
    $empresa = Empresa::create([
        'user_id' => $owner->id,
        'nombre_empresa' => 'Resto Demo',
        'slug' => 'resto-demo',
        'celular' => '71234567',
        'tipo' => 'Restaurante / Comida / Cafetería',
    ]);

    for ($i = 1; $i <= 6; $i++) {
        $this->actingAs($owner)
            ->post(route('productos.store', ['empresa' => $empresa->slug]), [
                'nombre' => "Combo {$i}",
                'categoria' => 'Combos',
                'descripcion' => 'Incluye papas y gaseosa',
                'precio' => 45,
                'precio_anterior' => 60,
                'stock' => 10,
            ])
            ->assertSessionHasNoErrors();
    }

    expect($empresa->productos()->count())->toBe(6);

    $primerProducto = Producto::withoutGlobalScopes()->where('empresa_id', $empresa->id)->firstOrFail();
    expect($primerProducto->categoria)->toBe('Combos');
    expect($primerProducto->descripcion)->toBe('Incluye papas y gaseosa');
    expect($primerProducto->precio_anterior)->toBe(60.0);

    // El séptimo producto debe seguir bloqueado por el límite de 6
    $this->actingAs($owner)
        ->post(route('productos.store', ['empresa' => $empresa->slug]), [
            'nombre' => 'Combo 7',
            'precio' => 50,
        ])
        ->assertSessionHasErrors(['limite']);

    expect($empresa->productos()->count())->toBe(6);

    // Edición con nuevos campos
    $this->actingAs($owner)
        ->patch(route('productos.update', ['empresa' => $empresa->slug, 'producto' => $primerProducto->id]), [
            'nombre' => 'Combo 1 Especial',
            'categoria' => 'Especiales',
            'descripcion' => 'Doble carne y queso',
            'precio' => 55,
            'precio_anterior' => 70,
        ])
        ->assertSessionHasNoErrors();

    expect($primerProducto->fresh()->categoria)->toBe('Especiales');
    expect($primerProducto->fresh()->precio_anterior)->toBe(70.0);
});

test('registro inicializa plantilla acorde al rubro de restaurante y moda', function () {
    $this->post('/register', [
        'name' => 'CHEF DEMO',
        'email' => 'chef@example.com',
        'password' => 'password123',
        'password_confirmation' => 'password123',
        'nombre_empresa' => 'BURGER LAB',
        'celular' => '+591 71111111',
        'tipo' => 'Restaurante / Comida / Cafetería',
    ])->assertSessionHasNoErrors();

    $burger = Empresa::where('slug', 'burger-lab')->firstOrFail();
    expect($burger->storefront_config['preset'])->toBe('gastro');
    expect($burger->storefront_config['design']['catalogVariant'])->toBe('menu');

    auth()->logout();

    $this->post('/register', [
        'name' => 'MODA DEMO',
        'email' => 'moda@example.com',
        'password' => 'password123',
        'password_confirmation' => 'password123',
        'nombre_empresa' => 'ATELIER SUR',
        'celular' => '+591 72222222',
        'tipo' => 'Tienda de Ropa / Moda / Accesorios',
    ])->assertSessionHasNoErrors();

    $atelier = Empresa::where('slug', 'atelier-sur')->firstOrFail();
    expect($atelier->storefront_config['preset'])->toBe('boutique');
    expect($atelier->storefront_config['design']['catalogVariant'])->toBe('lookbook');
});

test('configuración de perfil multi-tenant responde y actualiza correctamente dentro del slug', function () {
    $owner = User::factory()->create([
        'name' => 'Usuario Inicial',
        'email' => 'inicial@example.com',
    ]);

    $empresa = Empresa::create([
        'user_id' => $owner->id,
        'nombre_empresa' => 'Tienda Settings',
        'slug' => 'tienda-settings',
        'celular' => '71234567',
        'tipo' => 'Moda',
    ]);

    $this->actingAs($owner)
        ->get(route('profile.edit', ['empresa' => $empresa->slug]))
        ->assertOk();

    $this->actingAs($owner)
        ->patch(route('profile.update', ['empresa' => $empresa->slug]), [
            'name' => 'Usuario Actualizado',
            'email' => 'inicial@example.com',
        ])
        ->assertRedirect(route('profile.edit', ['empresa' => $empresa->slug]));

    expect($owner->fresh()->name)->toBe('Usuario Actualizado');
});
