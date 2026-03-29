<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;

class Resident extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'user_id',
        'full_name',
        'phone',
        'ktp_photo',
        'resident_type',
        'marital_status',
        'is_active',
        'notes',
    ];

    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
        ];
    }

    // ── Relationships ──────────────────────────────

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function occupancies(): HasMany
    {
        return $this->hasMany(HouseOccupant::class);
    }

    public function activeOccupancy(): HasOne
    {
        return $this->hasOne(HouseOccupant::class)->where('is_active', true);
    }

    public function bills(): HasMany
    {
        return $this->hasMany(Bill::class);
    }

    public function payments(): HasMany
    {
        return $this->hasMany(Payment::class);
    }

    // ── Scopes ─────────────────────────────────────

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public function scopePermanent($query)
    {
        return $query->where('resident_type', 'permanent');
    }

    public function scopeContract($query)
    {
        return $query->where('resident_type', 'contract');
    }

    // ── Helpers ────────────────────────────────────

    public function getCurrentHouse()
    {
        return $this->activeOccupancy?->house;
    }

    public function isPermanent(): bool
    {
        return $this->resident_type === 'permanent';
    }

    public function isContract(): bool
    {
        return $this->resident_type === 'contract';
    }
}
