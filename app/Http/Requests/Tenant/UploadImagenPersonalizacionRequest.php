<?php

namespace App\Http\Requests\Tenant;

use Illuminate\Foundation\Http\FormRequest;

class UploadImagenPersonalizacionRequest extends FormRequest
{
    public function authorize(): bool
    {
        $empresa = $this->user()?->empresa;

        return $empresa !== null && $empresa->id === app('tenant')?->id;
    }

    public function rules(): array
    {
        return [
            'imagen' => ['required', 'image', 'mimes:jpeg,png,jpg,gif,webp', 'max:4096'],
        ];
    }

    public function messages(): array
    {
        return [
            'imagen.required' => 'Debes seleccionar una imagen para subir.',
            'imagen.image' => 'El archivo seleccionado debe ser una imagen válida.',
            'imagen.mimes' => 'Solo se permiten imágenes en formato JPG, PNG, WEBP o GIF.',
            'imagen.max' => 'La imagen no debe pesar más de 4 MB.',
        ];
    }
}
