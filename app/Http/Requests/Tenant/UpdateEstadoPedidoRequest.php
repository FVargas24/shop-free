<?php

namespace App\Http\Requests\Tenant;

use App\Models\Pedido;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateEstadoPedidoRequest extends FormRequest
{
    public function authorize(): bool
    {
        $empresa = $this->user()?->empresa;
        $tenant = app()->bound('tenant') ? app('tenant') : null;
        $pedido = $this->route('pedido');

        if (! $empresa || ! $tenant || $empresa->id !== $tenant->id) {
            return false;
        }

        return $pedido instanceof Pedido && $pedido->empresa_id === $empresa->id;
    }

    public function rules(): array
    {
        return [
            'estado' => ['required', 'string', Rule::in(Pedido::ESTADOS)],
        ];
    }

    public function messages(): array
    {
        return [
            'estado.required' => 'Debes seleccionar un estado para el pedido.',
            'estado.in' => 'El estado seleccionado no es válido.',
        ];
    }
}
