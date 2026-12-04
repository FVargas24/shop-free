<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('pedidos', function (Blueprint $table) {
            if (!Schema::hasColumn('pedidos', 'estado')) {
                $table->string('estado', 30)->default('pendiente')->after('total');
            }
        });

        Schema::table('pedido_productos', function (Blueprint $table) {
            if (!Schema::hasColumn('pedido_productos', 'talla')) {
                $table->string('talla', 50)->nullable()->after('cantidad');
            }
            if (!Schema::hasColumn('pedido_productos', 'color')) {
                $table->string('color', 60)->nullable()->after('talla');
            }
            if (!Schema::hasColumn('pedido_productos', 'precio_unitario')) {
                $table->decimal('precio_unitario', 10, 2)->nullable()->after('color');
            }
        });
    }

    public function down(): void
    {
        Schema::table('pedidos', function (Blueprint $table) {
            if (Schema::hasColumn('pedidos', 'estado')) {
                $table->dropColumn('estado');
            }
        });

        Schema::table('pedido_productos', function (Blueprint $table) {
            $columns = array_filter(
                ['talla', 'color', 'precio_unitario'],
                fn (string $col) => Schema::hasColumn('pedido_productos', $col)
            );
            if (!empty($columns)) {
                $table->dropColumn($columns);
            }
        });
    }
};
