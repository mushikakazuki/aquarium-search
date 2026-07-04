<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('correction_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('aquarium_id')->constrained('aquariums')->cascadeOnDelete();
            $table->string('field_name', 100)->comment('修正対象の項目名');
            $table->text('content')->comment('修正内容の説明');
            $table->string('status', 20)->default('pending')->index()->comment('pending | approved | rejected');
            $table->text('admin_note')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('correction_requests');
    }
};
