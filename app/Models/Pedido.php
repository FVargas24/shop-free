<?php

namespace App\Models;

use App\Traits\BelongsToTenant;
use Illuminate\Database\Eloquent\Model;

class Pedido extends Model
{
    use BelongsToTenant;

    public const ESTADOS = ['pendiente', 'confirmado', 'entregado', 'cancelado'];

    protected $fillable = [
        'empresa_id',
        'cliente',
        'celular',
        'departamento',
        'pais',
        'total',
        'estado',
    ];

    public function productos()
    {
        return $this->belongsToMany(Producto::class, 'pedido_productos')
            ->withPivot(['cantidad', 'talla', 'color', 'precio_unitario'])
            ->withTimestamps();
    }
}
