<?php

namespace App\Http\Requests\Storefront;

use Illuminate\Foundation\Http\FormRequest;

class StorePedidoRequest extends FormRequest
{
    public function authorize(): bool
    {
        return app()->bound('tenant');
    }

    public function rules(): array
    {
        return [
            'cliente' => ['required', 'string', 'max:255'],
            'celular' => ['required', 'string', 'max:30'],
            'departamento' => ['required', 'string', 'max:100'],
            'pais' => ['required', 'string', 'max:100'],
            'items' => ['required', 'array', 'min:1'],
            'items.*.id' => ['required', 'integer'],
            'items.*.cantidad' => ['required', 'integer', 'min:1', 'max:999'],
            'items.*.talla' => ['nullable', 'string', 'max:50'],
            'items.*.color' => ['nullable', 'string', 'max:60'],
        ];
    }

    public function messages(): array
    {
        return [
            'items.required' => 'Tu carrito está vacío.',
            'items.min' => 'Debes agregar al menos un producto.',
        ];
    }
}
