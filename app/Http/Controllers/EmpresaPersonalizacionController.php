<?php

namespace App\Http\Controllers;

use App\Http\Requests\Tenant\UpdatePersonalizacionRequest;
use App\Services\PersonalizacionService;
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
}
