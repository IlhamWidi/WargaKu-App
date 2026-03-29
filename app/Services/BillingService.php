<?php

namespace App\Services;

use App\Models\Bill;
use App\Models\House;
use App\Models\HouseOccupant;
use Illuminate\Support\Facades\DB;

class BillingService
{
    /**
     * Generate monthly bills for all eligible houses.
     *
     * Business Rules:
     * - Permanent houses: ALWAYS generate bills
     * - Contract/flexible houses: only if currently occupied (active occupant exists)
     * - Two bill types per house: security (100k) and cleaning (15k)
     * - Skip if bill already exists for that house/month/year/type
     */
    public function generateMonthlyBills(int $month, int $year): array
    {
        $generated = 0;
        $skipped = 0;

        $houses = House::with('activeOccupant.resident')->get();

        DB::beginTransaction();

        try {
            foreach ($houses as $house) {
                if (!$house->shouldBeBilled()) {
                    $skipped++;
                    continue;
                }

                $resident = $house->getCurrentResident();
                $residentId = $resident?->id;

                foreach (['security', 'cleaning'] as $type) {
                    $amount = $type === 'security' ? Bill::SECURITY_AMOUNT : Bill::CLEANING_AMOUNT;

                    $exists = Bill::where('house_id', $house->id)
                        ->where('bill_month', $month)
                        ->where('bill_year', $year)
                        ->where('bill_type', $type)
                        ->exists();

                    if ($exists) {
                        $skipped++;
                        continue;
                    }

                    Bill::create([
                        'house_id' => $house->id,
                        'resident_id' => $residentId,
                        'bill_month' => $month,
                        'bill_year' => $year,
                        'bill_type' => $type,
                        'amount' => $amount,
                        'status' => 'unpaid',
                        'paid_amount' => 0,
                        'due_date' => \Carbon\Carbon::create($year, $month, 10),
                    ]);

                    $generated++;
                }
            }

            DB::commit();
        } catch (\Exception $e) {
            DB::rollBack();
            throw $e;
        }

        return [
            'generated' => $generated,
            'skipped' => $skipped,
        ];
    }

    /**
     * Get billing summary for a specific period.
     */
    public function getPeriodSummary(int $month, int $year): array
    {
        $bills = Bill::forPeriod($month, $year)->get();

        return [
            'total_bills' => $bills->count(),
            'total_amount' => $bills->sum('amount'),
            'paid_amount' => $bills->where('status', 'paid')->sum('amount'),
            'unpaid_amount' => $bills->where('status', '!=', 'paid')->sum(fn($b) => $b->getRemainingAmount()),
            'paid_count' => $bills->where('status', 'paid')->count(),
            'unpaid_count' => $bills->where('status', 'unpaid')->count(),
            'partial_count' => $bills->where('status', 'partial')->count(),
        ];
    }

    /**
     * Get all unpaid/overdue bills for a specific resident.
     */
    public function getResidentOutstanding(int $residentId): \Illuminate\Database\Eloquent\Collection
    {
        return Bill::where('resident_id', $residentId)
            ->whereIn('status', ['unpaid', 'partial'])
            ->orderBy('bill_year')
            ->orderBy('bill_month')
            ->get();
    }
}
