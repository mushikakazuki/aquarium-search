<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('shows', function (Blueprint $table) {
            $table->id();
            $table->foreignId('aquarium_id')->constrained('aquariums')->cascadeOnDelete();
            $table->string('name', 100);
            $table->time('start_time');
            $table->unsignedSmallInteger('duration_minutes')->nullable();
            $table->string('location', 100)->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('shows');
    }
};
