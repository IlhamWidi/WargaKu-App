<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('expenses', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description')->nullable();
            $table->decimal('amount', 12, 2);
            $table->date('expense_date');
            $table->enum('category', [
                'security_salary',    // Gaji satpam
                'electricity',        // Token listrik pos satpam
                'road_repair',        // Perbaikan jalan
                'drainage_repair',    // Perbaikan selokan
                'operational',        // Kebutuhan operasional
                'maintenance',        // Perawatan fasilitas
                'other',              // Lain-lain
            ]);
            $table->enum('expense_type', ['recurring', 'incidental'])->default('recurring');
            $table->string('receipt_file')->nullable(); // bukti pengeluaran
            $table->foreignId('recorded_by')->nullable()->constrained('users')->nullOnDelete();
            $table->text('notes')->nullable();
            $table->timestamps();

            $table->index('expense_date');
            $table->index('category');
            $table->index('expense_type');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('expenses');
    }
};
