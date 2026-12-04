<?php

namespace App\Http\Middleware;

use App\Models\Empresa;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class TenantMiddleware
{
    public function handle(Request $request, Closure $next): Response
    {
        $slug = $request->route('empresa');

        if (!is_string($slug) || $slug === '') {
            return $next($request);
        }

        $tenant = Empresa::where('slug', $slug)->first();

        if (!$tenant) {
            abort(404, 'Empresa no encontrada');
        }

        app()->instance('tenant', $tenant);

        return $next($request);
    }
}
