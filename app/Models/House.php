<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class House extends Model
{
    use HasFactory;

    protected $fillable = [
        'house_number',
        'block',
        'house_type',
        'occupancy_status',
        'notes',
    ];

    // ── Relationships ──────────────────────────────

    public function occupants(): HasMany
    {
        return $this->hasMany(HouseOccupant::class);
    }

    public function activeOccupant(): HasOne
    {
        return $this->hasOne(HouseOccupant::class)->where('is_active', true);
    }

    public function bills(): HasMany
    {
        return $this->hasMany(Bill::class);
    }

    // ── Scopes ─────────────────────────────────────

    public function scopeOccupied($query)
    {
        return $query->where('occupancy_status', 'occupied');
    }

    public function scopeVacant($query)
    {
        return $query->where('occupancy_status', 'vacant');
    }

    public function scopePermanent($query)
    {
        return $query->where('house_type', 'permanent');
    }

    public function scopeContract($query)
    {
        return $query->where('house_type', 'contract');
    }

    // ── Helpers ────────────────────────────────────

    public function isOccupied(): bool
    {
        return $this->occupancy_status === 'occupied';
    }

    public function isPermanent(): bool
    {
        return $this->house_type === 'permanent';
    }

    /**
     * Determine if billing should be generated for this house.
     * Permanent houses always get billed.
     * Contract/flexible houses only get billed when occupied.
     */
    public function shouldBeBilled(): bool
    {
        if ($this->isPermanent()) {
            return true;
        }
        return $this->isOccupied();
    }

    public function getCurrentResident()
    {
        return $this->activeOccupant?->resident;
    }
}
