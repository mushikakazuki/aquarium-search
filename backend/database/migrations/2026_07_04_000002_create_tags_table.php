<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tags', function (Blueprint $table) {
            $table->id();
            $table->string('name', 50)->unique();
            $table->timestamps();
        });

        Schema::create('aquarium_tag', function (Blueprint $table) {
            $table->id();
            $table->foreignId('aquarium_id')->constrained('aquariums')->cascadeOnDelete();
            $table->foreignId('tag_id')->constrained()->cascadeOnDelete();
            $table->unique(['aquarium_id', 'tag_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('aquarium_tag');
        Schema::dropIfExists('tags');
    }
};
