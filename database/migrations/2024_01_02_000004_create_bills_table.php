<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('bills', function (Blueprint $table) {
            $table->id();
            $table->foreignId('house_id')->constrained('houses')->cascadeOnDelete();
            $table->foreignId('resident_id')->nullable()->constrained('residents')->nullOnDelete();
            $table->unsignedSmallInteger('bill_month'); // 1-12
            $table->unsignedSmallInteger('bill_year');
            $table->enum('bill_type', ['security', 'cleaning']); // satpam / kebersihan
            $table->decimal('amount', 12, 2);
            $table->enum('status', ['unpaid', 'paid', 'partial'])->default('unpaid');
            $table->decimal('paid_amount', 12, 2)->default(0);
            $table->date('due_date')->nullable();
            $table->date('paid_date')->nullable();
            $table->text('notes')->nullable();
            $table->timestamps();

            // Prevent duplicate bills for same house/month/year/type
            $table->unique(['house_id', 'bill_month', 'bill_year', 'bill_type'], 'unique_bill');
            $table->index(['status']);
            $table->index(['bill_year', 'bill_month']);
            $table->index(['resident_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bills');
    }
};
