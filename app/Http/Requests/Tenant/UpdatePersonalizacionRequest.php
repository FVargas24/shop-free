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
            'celular' => ['nullable', 'string', 'max:30'],
            'descripcion' => ['nullable', 'string', 'max:500'],
            'tema_color' => ['required', 'string', 'in:crimson,emerald,indigo,rose,amber,violet,slate'],
            'fondo_estilo' => ['required', 'string', 'in:clean,aurora,dots,grid,cross-grid,retro-grid,particles,mesh,beams,wave'],
            'tipografia' => ['required', 'string', 'in:inter,outfit,poppins,dmsans,playfair,cinzel,jakarta'],
            'layout_vista' => ['required', 'string', 'in:grid,list'],
            'logo_url' => ['nullable', 'string', 'max:1000'],
            'storefront_config' => ['nullable', 'array'],
            'storefront_config.preset' => ['nullable', 'string', 'in:base,minimal,boutique,gastro,bio,tech,luxury'],
            'storefront_config.design' => ['nullable', 'array'],
            'storefront_config.design.customAccentHex' => ['nullable', 'string', 'regex:/^#[0-9A-Fa-f]{6}$/'],
            'storefront_config.design.headerStyle' => ['nullable', 'string', 'in:classic,floating,centered,search,bio'],
            'storefront_config.design.heroVariant' => ['nullable', 'string', 'in:overlay,split,centered,compact'],
            'storefront_config.design.catalogVariant' => ['nullable', 'string', 'in:tabs,sidebar,menu,lookbook'],
            'storefront_config.design.cardStyle' => ['nullable', 'string', 'in:clean,bordered,elevated'],
            'storefront_config.design.imageAspect' => ['nullable', 'string', 'in:1:1,4:5,4:3'],
            'storefront_config.design.radiusStyle' => ['nullable', 'string', 'in:sharp,soft,pill'],
            'storefront_config.design.surfaceTone' => ['nullable', 'string', 'in:auto,light,dark'],
            'storefront_config.design.showFloatingWhatsapp' => ['nullable', 'boolean'],
            'storefront_config.social' => ['nullable', 'array'],
            'storefront_config.social.instagram' => ['nullable', 'string', 'max:500'],
            'storefront_config.social.facebook' => ['nullable', 'string', 'max:500'],
            'storefront_config.social.tiktok' => ['nullable', 'string', 'max:500'],
            'storefront_config.sections' => ['nullable', 'array'],
            'storefront_config.sections.*.id' => ['required_with:storefront_config.sections', 'string', 'max:60'],
            'storefront_config.sections.*.type' => ['required_with:storefront_config.sections', 'string', 'in:announcement_bar,hero_banner,benefits_bar,product_catalog,promo_banner,store_info'],
            'storefront_config.sections.*.visible' => ['required_with:storefront_config.sections', 'boolean'],
            'storefront_config.sections.*.props' => ['nullable', 'array'],
        ];
    }
}
