<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('residents', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('full_name');
            $table->string('phone', 20)->nullable();
            $table->string('ktp_photo')->nullable(); // path to uploaded KTP image
            $table->enum('resident_type', ['permanent', 'contract'])->default('permanent');
            $table->enum('marital_status', ['married', 'single', 'divorced', 'widowed'])->default('single');
            $table->boolean('is_active')->default(true);
            $table->text('notes')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->index('resident_type');
            $table->index('is_active');
            $table->index('full_name');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('residents');
    }
};
