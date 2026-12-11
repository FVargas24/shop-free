<?php

namespace App\Models;

use App\Traits\BelongsToTenant;
use Illuminate\Database\Eloquent\Model;

class Producto extends Model
{
    use BelongsToTenant;

    protected $fillable = [
        'empresa_id',
        'nombre',
        'categoria',
        'descripcion',
        'precio',
        'precio_anterior',
        'stock',
        'imagen',
        'tallas',
        'colores',
    ];

    protected $casts = [
        'precio' => 'float',
        'precio_anterior' => 'float',
        'tallas' => 'array',
        'colores' => 'array',
    ];


    public function pedidos()
    {
        return $this->belongsToMany(Pedido::class, 'pedido_productos')
            ->withPivot(['cantidad', 'talla', 'color', 'precio_unitario'])
            ->withTimestamps();
    }
}
