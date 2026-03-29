<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('houses', function (Blueprint $table) {
            $table->id();
            $table->string('house_number', 10); // e.g., 01, 05
            $table->string('block', 10)->nullable();       // e.g., Blok A, Blok B
            $table->enum('house_type', ['permanent', 'contract', 'flexible'])->default('permanent');
            $table->enum('occupancy_status', ['occupied', 'vacant'])->default('vacant');
            $table->text('notes')->nullable();
            $table->timestamps();

            $table->unique(['house_number', 'block'], 'unique_house_per_block');
            $table->index('house_type');
            $table->index('occupancy_status');
            $table->index('block');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('houses');
    }
};
