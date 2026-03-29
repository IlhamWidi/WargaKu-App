<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Expense extends Model
{
    protected $fillable = [
        'title',
        'description',
        'amount',
        'expense_date',
        'category',
        'expense_type',
        'receipt_file',
        'recorded_by',
        'notes',
    ];

    protected function casts(): array
    {
        return [
            'amount' => 'decimal:2',
            'expense_date' => 'date:Y-m-d',
        ];
    }

    // ── Constants ──────────────────────────────────

    const CATEGORIES = [
        'security_salary' => 'Gaji Satpam',
        'electricity' => 'Token Listrik',
        'road_repair' => 'Perbaikan Jalan',
        'drainage_repair' => 'Perbaikan Selokan',
        'operational' => 'Operasional',
        'maintenance' => 'Perawatan Fasilitas',
        'other' => 'Lain-lain',
    ];

    const TYPES = [
        'recurring' => 'Rutin',
        'incidental' => 'Insidental',
    ];

    // ── Relationships ──────────────────────────────

    public function recorder(): BelongsTo
    {
        return $this->belongsTo(User::class, 'recorded_by');
    }

    // ── Scopes ─────────────────────────────────────

    public function scopeForMonth($query, int $month, int $year)
    {
        return $query->whereMonth('expense_date', $month)
                     ->whereYear('expense_date', $year);
    }

    public function scopeRecurring($query)
    {
        return $query->where('expense_type', 'recurring');
    }

    public function scopeIncidental($query)
    {
        return $query->where('expense_type', 'incidental');
    }

    // ── Helpers ────────────────────────────────────

    public function getCategoryLabel(): string
    {
        return self::CATEGORIES[$this->category] ?? $this->category;
    }

    public function getTypeLabel(): string
    {
        return self::TYPES[$this->expense_type] ?? $this->expense_type;
    }
}
