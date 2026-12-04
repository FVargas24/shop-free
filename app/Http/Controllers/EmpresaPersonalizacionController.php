<?php

namespace App\Http\Controllers;

use App\Http\Requests\Tenant\UpdatePersonalizacionRequest;
use App\Http\Requests\Tenant\UploadImagenPersonalizacionRequest;
use App\Services\PersonalizacionService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;

class EmpresaPersonalizacionController extends Controller
{
    public function __construct(
        protected PersonalizacionService $personalizacionService
    ) {}

    public function edit(Request $request)
    {
        $empresa = $request->user()->empresa;

        return Inertia::render('personalizar', [
            'empresa' => $empresa,
            'storefrontConfig' => $this->personalizacionService->resolveConfig($empresa),
            'productosMuestra' => $empresa->productos()->take(8)->get(),
        ]);
    }

    public function update(UpdatePersonalizacionRequest $request)
    {
        $empresa = $request->user()->empresa;

        $this->personalizacionService->actualizar($empresa, $request->validated());

        return back()->with('success', 'Catálogo personalizado con éxito');
    }

    public function uploadImagen(UploadImagenPersonalizacionRequest $request): JsonResponse
    {
        $empresa = $request->user()->empresa;
        $url = $this->personalizacionService->guardarImagen($empresa, $request->file('imagen'));

        return response()->json(['url' => $url]);
    }
}
