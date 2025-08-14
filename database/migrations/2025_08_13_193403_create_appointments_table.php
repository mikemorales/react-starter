<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('appointments', function (Blueprint $table) {
            $table->id();
            $table->integer('route_type_id'); // 1=Ruta1, 2=Ruta2, 3=Ruta3, etc.
            $table->string('agenda')->nullable(); // Campo agenda (automático autenticado)
            $table->string('chemical_conductor')->nullable(); // Químico/Conductor
            $table->string('hour'); // Hora
            $table->string('patient'); // Paciente
            $table->string('transfer')->nullable(); // Traslado
            $table->text('notes')->nullable(); // Notas
            $table->text('address')->nullable(); // Dirección
            $table->text('transfer_duration'); // Lapso de traslado
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('appointments');
    }
};