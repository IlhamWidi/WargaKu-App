<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Bill extends Model
{
    use HasFactory;

    protected $fillable = [
        'house_id',
        'resident_id',
        'bill_month',
        'bill_year',
        'bill_type',
        'amount',
        'status',
        'paid_amount',
        'due_date',
        'paid_date',
        'notes',
    ];

    protected function casts(): array
    {
        return [
            'amount' => 'decimal:2',
            'paid_amount' => 'decimal:2',
            'due_date' => 'date',
            'paid_date' => 'date',
        ];
    }

    // ── Constants ──────────────────────────────────

    const SECURITY_AMOUNT = 100000;
    const CLEANING_AMOUNT = 15000;

    // ── Relationships ──────────────────────────────

    public function house(): BelongsTo
    {
        return $this->belongsTo(House::class);
    }

    public function resident(): BelongsTo
    {
        return $this->belongsTo(Resident::class);
    }

    public function paymentDetails(): HasMany
    {
        return $this->hasMany(PaymentDetail::class);
    }

    // ── Scopes ─────────────────────────────────────

    public function scopeUnpaid($query)
    {
        return $query->where('status', 'unpaid');
    }

    public function scopePaid($query)
    {
        return $query->where('status', 'paid');
    }

    public function scopeForPeriod($query, int $month, int $year)
    {
        return $query->where('bill_month', $month)->where('bill_year', $year);
    }

    public function scopeForYear($query, int $year)
    {
        return $query->where('bill_year', $year);
    }

    public function scopeSecurity($query)
    {
        return $query->where('bill_type', 'security');
    }

    public function scopeCleaning($query)
    {
        return $query->where('bill_type', 'cleaning');
    }

    // ── Helpers ────────────────────────────────────

    public function isPaid(): bool
    {
        return $this->status === 'paid';
    }

    public function getRemainingAmount(): float
    {
        return max(0, $this->amount - $this->paid_amount);
    }

    public function getPeriodLabel(): string
    {
        $months = [
            1 => 'Januari', 2 => 'Februari', 3 => 'Maret', 4 => 'April',
            5 => 'Mei', 6 => 'Juni', 7 => 'Juli', 8 => 'Agustus',
            9 => 'September', 10 => 'Oktober', 11 => 'November', 12 => 'Desember'
        ];
        return ($months[$this->bill_month] ?? '') . ' ' . $this->bill_year;
    }

    public function getTypeLabel(): string
    {
        return match($this->bill_type) {
            'security' => 'Iuran Satpam',
            'cleaning' => 'Iuran Kebersihan',
            default => $this->bill_type,
        };
    }
}
