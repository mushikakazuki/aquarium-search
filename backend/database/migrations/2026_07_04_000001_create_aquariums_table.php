<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('aquariums', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('prefecture', 20)->index();
            $table->string('city', 50)->nullable();
            $table->string('address')->nullable();
            $table->decimal('latitude', 10, 7)->nullable();
            $table->decimal('longitude', 10, 7)->nullable();
            $table->text('description')->nullable();
            $table->string('opening_hours')->nullable();
            $table->unsignedInteger('admission_fee_adult')->nullable();
            $table->unsignedInteger('admission_fee_child')->nullable();
            $table->unsignedInteger('annual_pass_fee')->nullable();
            $table->string('official_url')->nullable();
            $table->string('image_url')->nullable();
            $table->text('access_info')->nullable();
            $table->boolean('is_jaza_member')->default(false);
            $table->unsignedInteger('annual_visitors')->nullable()->comment('年間来場者数');
            $table->unsignedInteger('water_volume')->nullable()->comment('総水量(トン)');
            $table->unsignedSmallInteger('stay_minutes')->nullable()->comment('所要時間目安(分)');
            $table->unsignedTinyInteger('indoor_rate')->nullable()->comment('屋内率(%)');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('aquariums');
    }
};
