<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureTenantOwner
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();
        $tenant = app()->bound('tenant') ? app('tenant') : null;

        if (!$user || !$tenant) {
            abort(403, 'Acceso no autorizado.');
        }

        if ($user->empresa?->id === $tenant->id) {
            return $next($request);
        }

        if ($user->empresa) {
            return redirect()->route('dashboard', ['empresa' => $user->empresa->slug]);
        }

        if ($user->isAdmin()) {
            return redirect()->route('admin.empresas.index');
        }

        abort(403, 'No tienes permisos para administrar esta tienda.');
    }
}
