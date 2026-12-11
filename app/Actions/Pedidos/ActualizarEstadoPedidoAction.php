<?php

namespace App\Actions\Pedidos;

use App\Models\Empresa;
use App\Models\Pedido;
use App\Models\Producto;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class ActualizarEstadoPedidoAction
{
    /**
     * Actualiza el estado de un pedido y ajusta el inventario de forma atómica
     * al cancelar o reactivar una orden previamente cancelada.
     */
    public function execute(Empresa $empresa, Pedido $pedido, string $nuevoEstado): Pedido
    {
        return DB::transaction(function () use ($empresa, $pedido, $nuevoEstado) {
            $pedidoBloqueado = Pedido::withoutGlobalScopes()
                ->where('empresa_id', $empresa->id)
                ->lockForUpdate()
                ->findOrFail($pedido->id);

            $estadoAnterior = $pedidoBloqueado->estado ?: 'pendiente';

            if ($estadoAnterior === $nuevoEstado) {
                return $pedidoBloqueado;
            }

            if ($estadoAnterior !== 'cancelado' && $nuevoEstado === 'cancelado') {
                $this->reponerStockDePedido($empresa, $pedidoBloqueado);
            } elseif ($estadoAnterior === 'cancelado' && $nuevoEstado !== 'cancelado') {
                $this->descontarStockPorReactivacion($empresa, $pedidoBloqueado);
            }

            $pedidoBloqueado->update(['estado' => $nuevoEstado]);

            return $pedidoBloqueado;
        });
    }

    private function agruparCantidadesPorProducto(Pedido $pedido): Collection
    {
        return DB::table('pedido_productos')
            ->where('pedido_id', $pedido->id)
            ->get(['producto_id', 'cantidad'])
            ->groupBy('producto_id')
            ->map(fn (Collection $lineas) => (int) $lineas->sum('cantidad'));
    }

    private function obtenerProductosBloqueados(Empresa $empresa, Collection $cantidadesPorProducto): Collection
    {
        if ($cantidadesPorProducto->isEmpty()) {
            return collect();
        }

        return Producto::withoutGlobalScopes()
            ->where('empresa_id', $empresa->id)
            ->whereIn('id', $cantidadesPorProducto->keys())
            ->lockForUpdate()
            ->get()
            ->keyBy('id');
    }

    private function reponerStockDePedido(Empresa $empresa, Pedido $pedido): void
    {
        $cantidadesPorProducto = $this->agruparCantidadesPorProducto($pedido);
        $productos = $this->obtenerProductosBloqueados($empresa, $cantidadesPorProducto);

        foreach ($cantidadesPorProducto as $productoId => $cantidad) {
            $producto = $productos->get($productoId);

            if ($producto && $producto->stock !== null) {
                $producto->increment('stock', $cantidad);
            }
        }
    }

    private function descontarStockPorReactivacion(Empresa $empresa, Pedido $pedido): void
    {
        $cantidadesPorProducto = $this->agruparCantidadesPorProducto($pedido);
        $productos = $this->obtenerProductosBloqueados($empresa, $cantidadesPorProducto);

        foreach ($cantidadesPorProducto as $productoId => $cantidad) {
            $producto = $productos->get($productoId);

            if (! $producto) {
                throw ValidationException::withMessages([
                    'estado' => 'No se puede reactivar el pedido porque uno o más productos ya no existen en el catálogo.',
                ]);
            }

            if ($producto->stock !== null && $producto->stock < $cantidad) {
                throw ValidationException::withMessages([
                    'estado' => "Stock insuficiente para reactivar \"{$producto->nombre}\" (disponible: {$producto->stock}, requerido: {$cantidad}).",
                ]);
            }
        }

        foreach ($cantidadesPorProducto as $productoId => $cantidad) {
            $producto = $productos->get($productoId);

            if ($producto && $producto->stock !== null) {
                $producto->decrement('stock', $cantidad);
            }
        }
    }
}
