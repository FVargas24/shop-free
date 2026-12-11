<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('productos', function (Blueprint $table) {
            if (! Schema::hasColumn('productos', 'categoria')) {
                $table->string('categoria', 80)->nullable()->after('nombre');
            }
            if (! Schema::hasColumn('productos', 'descripcion')) {
                $table->string('descripcion', 300)->nullable()->after('categoria');
            }
            if (! Schema::hasColumn('productos', 'precio_anterior')) {
                $table->decimal('precio_anterior', 10, 2)->nullable()->after('precio');
            }
        });
    }

    public function down(): void
    {
        Schema::table('productos', function (Blueprint $table) {
            $columns = array_filter(
                ['categoria', 'descripcion', 'precio_anterior'],
                fn (string $col) => Schema::hasColumn('productos', $col)
            );

            if (! empty($columns)) {
                $table->dropColumn($columns);
            }
        });
    }
};
