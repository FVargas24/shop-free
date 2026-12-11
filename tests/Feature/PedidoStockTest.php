<?php

use App\Models\Empresa;
use App\Models\Pedido;
use App\Models\Producto;
use App\Models\User;

function crearTiendaConDueño(string $slug = 'tienda-demo'): array
{
    $owner = User::factory()->create();

    $empresa = Empresa::create([
        'user_id' => $owner->id,
        'nombre_empresa' => ucfirst($slug),
        'slug' => $slug,
        'celular' => '71234567',
        'tipo' => 'Moda',
        'activo' => true,
        'fecha_expiracion' => now()->addMonth(),
    ]);

    return [$owner, $empresa];
}

test('crear pedido con variantes descuenta el stock total del producto', function () {
    [, $empresa] = crearTiendaConDueño('mi-tienda');

    $producto = Producto::create([
        'empresa_id' => $empresa->id,
        'nombre' => 'Polera Oversize',
        'precio' => 100,
        'stock' => 10,
        'tallas' => ['M', 'L'],
        'colores' => [['nombre' => 'Negro', 'hex' => '#000000']],
    ]);

    $response = $this->post(route('pedidos.store', ['empresa' => $empresa->slug]), [
        'cliente' => 'JUAN PEREZ',
        'celular' => '+591 71234567',
        'departamento' => 'Santa Cruz',
        'pais' => 'Bolivia',
        'items' => [
            ['id' => $producto->id, 'cantidad' => 2, 'talla' => 'M', 'color' => 'Negro'],
            ['id' => $producto->id, 'cantidad' => 3, 'talla' => 'L', 'color' => 'Negro'],
        ],
    ]);

    $response->assertSessionHasNoErrors();
    expect($producto->fresh()->stock)->toBe(5);
    expect(Pedido::withoutGlobalScopes()->where('empresa_id', $empresa->id)->first()?->estado)->toBe('pendiente');
});

test('cambiar estado entre pendiente confirmado y entregado no modifica el stock', function () {
    [$owner, $empresa] = crearTiendaConDueño('tienda-estados');

    $producto = Producto::create([
        'empresa_id' => $empresa->id,
        'nombre' => 'Gorra Clásica',
        'precio' => 60,
        'stock' => 8,
    ]);

    $this->post(route('pedidos.store', ['empresa' => $empresa->slug]), [
        'cliente' => 'ANA LOPEZ',
        'celular' => '+591 72222222',
        'departamento' => 'La Paz',
        'pais' => 'Bolivia',
        'items' => [
            ['id' => $producto->id, 'cantidad' => 3],
        ],
    ]);

    $pedido = Pedido::withoutGlobalScopes()->where('empresa_id', $empresa->id)->firstOrFail();
    expect($producto->fresh()->stock)->toBe(5);

    $this->actingAs($owner)
        ->patch(route('pedidos.estado.update', ['empresa' => $empresa->slug, 'pedido' => $pedido->id]), [
            'estado' => 'confirmado',
        ])
        ->assertSessionHasNoErrors();

    expect($producto->fresh()->stock)->toBe(5);

    $this->actingAs($owner)
        ->patch(route('pedidos.estado.update', ['empresa' => $empresa->slug, 'pedido' => $pedido->id]), [
            'estado' => 'entregado',
        ])
        ->assertSessionHasNoErrors();

    expect($producto->fresh()->stock)->toBe(5);
    expect($pedido->fresh()->estado)->toBe('entregado');
});

test('cancelar un pedido repone todas las unidades descontadas incluyendo varias líneas del mismo producto', function () {
    [$owner, $empresa] = crearTiendaConDueño('tienda-cancelar');

    $producto = Producto::create([
        'empresa_id' => $empresa->id,
        'nombre' => 'Chaqueta Denim',
        'precio' => 250,
        'stock' => 10,
        'tallas' => ['S', 'M'],
    ]);

    $this->post(route('pedidos.store', ['empresa' => $empresa->slug]), [
        'cliente' => 'CARLOS RUIZ',
        'celular' => '+591 73333333',
        'departamento' => 'Cochabamba',
        'pais' => 'Bolivia',
        'items' => [
            ['id' => $producto->id, 'cantidad' => 2, 'talla' => 'S'],
            ['id' => $producto->id, 'cantidad' => 4, 'talla' => 'M'],
        ],
    ]);

    $pedido = Pedido::withoutGlobalScopes()->where('empresa_id', $empresa->id)->firstOrFail();
    expect($producto->fresh()->stock)->toBe(4);

    $this->actingAs($owner)
        ->patch(route('pedidos.estado.update', ['empresa' => $empresa->slug, 'pedido' => $pedido->id]), [
            'estado' => 'cancelado',
        ])
        ->assertSessionHasNoErrors();

    expect($producto->fresh()->stock)->toBe(10);
    expect($pedido->fresh()->estado)->toBe('cancelado');

    // Repetir cancelación no debe duplicar la reposición
    $this->actingAs($owner)
        ->patch(route('pedidos.estado.update', ['empresa' => $empresa->slug, 'pedido' => $pedido->id]), [
            'estado' => 'cancelado',
        ])
        ->assertSessionHasNoErrors();

    expect($producto->fresh()->stock)->toBe(10);
});

test('productos con stock ilimitado mantienen stock null al crear y cancelar un pedido', function () {
    [$owner, $empresa] = crearTiendaConDueño('tienda-ilimitada');

    $producto = Producto::create([
        'empresa_id' => $empresa->id,
        'nombre' => 'Servicio Digital',
        'precio' => 50,
        'stock' => null,
    ]);

    $this->post(route('pedidos.store', ['empresa' => $empresa->slug]), [
        'cliente' => 'MARIA GOMEZ',
        'celular' => '+591 74444444',
        'departamento' => 'Tarija',
        'pais' => 'Bolivia',
        'items' => [
            ['id' => $producto->id, 'cantidad' => 5],
        ],
    ]);

    $pedido = Pedido::withoutGlobalScopes()->where('empresa_id', $empresa->id)->firstOrFail();
    expect($producto->fresh()->stock)->toBeNull();

    $this->actingAs($owner)
        ->patch(route('pedidos.estado.update', ['empresa' => $empresa->slug, 'pedido' => $pedido->id]), [
            'estado' => 'cancelado',
        ])
        ->assertSessionHasNoErrors();

    expect($producto->fresh()->stock)->toBeNull();
});

test('reactivar un pedido cancelado descuenta stock si alcanza y falla si no hay stock suficiente', function () {
    [$owner, $empresa] = crearTiendaConDueño('tienda-reactivar');

    $producto = Producto::create([
        'empresa_id' => $empresa->id,
        'nombre' => 'Zapatillas Urbanas',
        'precio' => 300,
        'stock' => 6,
    ]);

    $this->post(route('pedidos.store', ['empresa' => $empresa->slug]), [
        'cliente' => 'LUIS TORRES',
        'celular' => '+591 75555555',
        'departamento' => 'Santa Cruz',
        'pais' => 'Bolivia',
        'items' => [
            ['id' => $producto->id, 'cantidad' => 4],
        ],
    ]);

    $pedido = Pedido::withoutGlobalScopes()->where('empresa_id', $empresa->id)->firstOrFail();
    expect($producto->fresh()->stock)->toBe(2);

    // Cancelar -> vuelve a 6
    $this->actingAs($owner)
        ->patch(route('pedidos.estado.update', ['empresa' => $empresa->slug, 'pedido' => $pedido->id]), [
            'estado' => 'cancelado',
        ])
        ->assertSessionHasNoErrors();

    expect($producto->fresh()->stock)->toBe(6);

    // Reactivar a confirmado -> vuelve a descontar 4, queda en 2
    $this->actingAs($owner)
        ->patch(route('pedidos.estado.update', ['empresa' => $empresa->slug, 'pedido' => $pedido->id]), [
            'estado' => 'confirmado',
        ])
        ->assertSessionHasNoErrors();

    expect($producto->fresh()->stock)->toBe(2);
    expect($pedido->fresh()->estado)->toBe('confirmado');

    // Volver a cancelar -> vuelve a 6
    $this->actingAs($owner)
        ->patch(route('pedidos.estado.update', ['empresa' => $empresa->slug, 'pedido' => $pedido->id]), [
            'estado' => 'cancelado',
        ])
        ->assertSessionHasNoErrors();

    // Reducir stock manualmente a 2 -> intentar reactivar 4 debe fallar con error en estado
    $producto->update(['stock' => 2]);

    $this->actingAs($owner)
        ->patch(route('pedidos.estado.update', ['empresa' => $empresa->slug, 'pedido' => $pedido->id]), [
            'estado' => 'confirmado',
        ])
        ->assertSessionHasErrors(['estado']);

    expect($producto->fresh()->stock)->toBe(2);
    expect($pedido->fresh()->estado)->toBe('cancelado');
});
