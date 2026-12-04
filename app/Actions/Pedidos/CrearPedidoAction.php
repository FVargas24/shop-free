<?php

namespace App\Actions\Pedidos;

use App\Models\Empresa;
use App\Models\Pedido;
use App\Models\Producto;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class CrearPedidoAction
{
    public function execute(Empresa $empresa, array $data): Pedido
    {
        if ($empresa->isExpired()) {
            throw ValidationException::withMessages([
                'tienda' => 'Esta tienda se encuentra pausada y no puede recibir pedidos en este momento.',
            ]);
        }

        return DB::transaction(function () use ($empresa, $data) {
            $items = collect($data['items']);
            $productos = $this->obtenerProductosBloqueados($empresa, $items);

            $this->validarDisponibilidadYStock($items, $productos);

            $total = $this->calcularTotal($items, $productos);

            $pedido = Pedido::create([
                'empresa_id' => $empresa->id,
                'cliente' => $data['cliente'],
                'celular' => $data['celular'],
                'departamento' => $data['departamento'],
                'pais' => $data['pais'],
                'total' => $total,
                'estado' => 'pendiente',
            ]);

            $this->adjuntarLineasYDescontarStock($pedido, $items, $productos);

            return $pedido;
        });
    }

    private function obtenerProductosBloqueados(Empresa $empresa, Collection $items): Collection
    {
        $ids = $items->pluck('id')->unique()->values();

        return Producto::withoutGlobalScopes()
            ->where('empresa_id', $empresa->id)
            ->whereIn('id', $ids)
            ->lockForUpdate()
            ->get()
            ->keyBy('id');
    }

    private function validarDisponibilidadYStock(Collection $items, Collection $productos): void
    {
        $cantidadPorProducto = [];

        foreach ($items as $item) {
            $producto = $productos->get($item['id']);

            if (!$producto) {
                throw ValidationException::withMessages([
                    'items' => 'Uno o más productos ya no están disponibles en esta tienda.',
                ]);
            }

            $cantidadPorProducto[$producto->id] = ($cantidadPorProducto[$producto->id] ?? 0) + (int) $item['cantidad'];
        }

        foreach ($cantidadPorProducto as $productoId => $cantidadSolicitada) {
            $producto = $productos->get($productoId);

            if ($producto->stock !== null && $producto->stock < $cantidadSolicitada) {
                throw ValidationException::withMessages([
                    'items' => "Stock insuficiente para \"{$producto->nombre}\" (disponible: {$producto->stock}).",
                ]);
            }
        }
    }

    private function calcularTotal(Collection $items, Collection $productos): float
    {
        return (float) $items->sum(function (array $item) use ($productos) {
            $producto = $productos->get($item['id']);

            return (float) $producto->precio * (int) $item['cantidad'];
        });
    }

    private function adjuntarLineasYDescontarStock(Pedido $pedido, Collection $items, Collection $productos): void
    {
        $cantidadesADescontar = [];

        foreach ($items as $item) {
            $producto = $productos->get($item['id']);
            $cantidad = (int) $item['cantidad'];

            $pedido->productos()->attach($producto->id, [
                'cantidad' => $cantidad,
                'talla' => $item['talla'] ?? null,
                'color' => $item['color'] ?? null,
                'precio_unitario' => $producto->precio,
            ]);

            $cantidadesADescontar[$producto->id] = ($cantidadesADescontar[$producto->id] ?? 0) + $cantidad;
        }

        foreach ($cantidadesADescontar as $productoId => $cantidad) {
            $producto = $productos->get($productoId);
            if ($producto->stock !== null) {
                $producto->decrement('stock', $cantidad);
            }
        }
    }
}
