<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Payment extends Model
{
    use HasFactory;

    protected $fillable = [
        'resident_id',
        'total_amount',
        'payment_date',
        'payment_method',
        'proof_file',
        'notes',
        'recorded_by',
    ];

    protected function casts(): array
    {
        return [
            'total_amount' => 'decimal:2',
            'payment_date' => 'date',
        ];
    }

    // ── Relationships ──────────────────────────────

    public function resident(): BelongsTo
    {
        return $this->belongsTo(Resident::class);
    }

    public function details(): HasMany
    {
        return $this->hasMany(PaymentDetail::class);
    }

    public function recorder(): BelongsTo
    {
        return $this->belongsTo(User::class, 'recorded_by');
    }

    // ── Helpers ────────────────────────────────────

    public function getMethodLabel(): string
    {
        return match($this->payment_method) {
            'cash' => 'Tunai',
            'transfer' => 'Transfer',
            'other' => 'Lainnya',
            default => $this->payment_method,
        };
    }
}
