<?php

namespace App\Http\Controllers;

use App\Actions\Pedidos\ActualizarEstadoPedidoAction;
use App\Actions\Pedidos\CrearPedidoAction;
use App\Http\Requests\Storefront\StorePedidoRequest;
use App\Http\Requests\Tenant\UpdateEstadoPedidoRequest;
use App\Models\Pedido;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PedidoController extends Controller
{
    public function __construct(
        protected CrearPedidoAction $crearPedido,
        protected ActualizarEstadoPedidoAction $actualizarEstadoPedido,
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

    public function updateEstado(UpdateEstadoPedidoRequest $request, string $empresa, Pedido $pedido)
    {
        $this->actualizarEstadoPedido->execute(
            app('tenant'),
            $pedido,
            $request->validated('estado')
        );

        return back()->with('success', 'Estado del pedido actualizado.');
    }
}
