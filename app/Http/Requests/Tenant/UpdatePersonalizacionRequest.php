<?php

namespace App\Http\Requests\Tenant;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePersonalizacionRequest extends FormRequest
{
    public function authorize(): bool
    {
        $empresa = $this->user()?->empresa;

        return $empresa !== null && $empresa->id === app('tenant')?->id;
    }

    public function rules(): array
    {
        return [
            'nombre_empresa' => ['required', 'string', 'max:255'],
            'celular' => ['nullable', 'string', 'max:30'],
            'descripcion' => ['nullable', 'string', 'max:500'],
            'tema_color' => ['required', 'string', 'in:crimson,emerald,indigo,rose,amber,violet,slate'],
            'fondo_estilo' => ['required', 'string', 'in:clean,aurora,dots,grid,cross-grid,retro-grid,particles,mesh,beams,wave'],
            'tipografia' => ['required', 'string', 'in:inter,outfit,poppins,dmsans,playfair,cinzel,jakarta'],
            'layout_vista' => ['required', 'string', 'in:grid,list'],
            'banner_url' => ['nullable', 'string', 'max:1000'],
            'logo_url' => ['nullable', 'string', 'max:1000'],
            'storefront_config' => ['nullable', 'array'],
            'storefront_config.preset' => ['nullable', 'string', 'in:base,minimal,boutique'],
            'storefront_config.social' => ['nullable', 'array'],
            'storefront_config.social.instagram' => ['nullable', 'string', 'max:500'],
            'storefront_config.social.facebook' => ['nullable', 'string', 'max:500'],
            'storefront_config.social.tiktok' => ['nullable', 'string', 'max:500'],
            'storefront_config.sections' => ['nullable', 'array'],
            'storefront_config.sections.*.id' => ['required_with:storefront_config.sections', 'string', 'max:60'],
            'storefront_config.sections.*.type' => ['required_with:storefront_config.sections', 'string', 'in:announcement_bar,hero_banner,benefits_bar,product_catalog,promo_banner'],
            'storefront_config.sections.*.visible' => ['required_with:storefront_config.sections', 'boolean'],
            'storefront_config.sections.*.props' => ['nullable', 'array'],
        ];
    }
}
