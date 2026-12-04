<?php

namespace App\Http\Controllers;

use App\Actions\Pedidos\CrearPedidoAction;
use App\Http\Requests\Storefront\StorePedidoRequest;
use App\Models\Pedido;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class PedidoController extends Controller
{
    public function __construct(
        protected CrearPedidoAction $crearPedido
    ) {}

    public function index(Request $request)
    {
        $pedidos = $request->user()->empresa->pedidos()
            ->with('productos')
            ->latest()
            ->get();

        return Inertia::render('dashboard', [
            'pedidos' => $pedidos,
        ]);
    }

    public function store(StorePedidoRequest $request)
    {
        $this->crearPedido->execute(app('tenant'), $request->validated());

        return back()->with('success', 'Pedido realizado con éxito.');
    }

    public function updateEstado(Request $request, string $empresa, Pedido $pedido)
    {
        if ($pedido->empresa_id !== app('tenant')?->id) {
            abort(403, 'No tienes permisos para actualizar este pedido.');
        }

        $validated = $request->validate([
            'estado' => ['required', 'string', Rule::in(Pedido::ESTADOS)],
        ]);

        $pedido->update(['estado' => $validated['estado']]);

        return back()->with('success', 'Estado del pedido actualizado.');
    }
}
