<?php

namespace App\Services;

use App\Models\Bill;
use App\Models\Payment;
use App\Models\PaymentDetail;
use Illuminate\Support\Facades\DB;

class PaymentService
{
    /**
     * Record a payment and allocate it to specific bills.
     *
     * @param int $residentId
     * @param array $billIds - array of bill IDs to pay
     * @param float $totalAmount
     * @param array $meta - payment_date, payment_method, proof_file, notes
     * @return Payment
     */
    public function recordPayment(
        int $residentId,
        array $billIds,
        float $totalAmount,
        array $meta = []
    ): Payment {
        return DB::transaction(function () use ($residentId, $billIds, $totalAmount, $meta) {
            $payment = Payment::create([
                'resident_id' => $residentId,
                'total_amount' => $totalAmount,
                'payment_date' => $meta['payment_date'] ?? now()->toDateString(),
                'payment_method' => $meta['payment_method'] ?? 'cash',
                'proof_file' => $meta['proof_file'] ?? null,
                'notes' => $meta['notes'] ?? null,
                'recorded_by' => auth()->id(),
            ]);

            $remainingAmount = $totalAmount;

            // Allocate payment to bills in order
            $bills = Bill::whereIn('id', $billIds)
                ->whereIn('status', ['unpaid', 'partial'])
                ->orderBy('bill_year')
                ->orderBy('bill_month')
                ->get();

            foreach ($bills as $bill) {
                if ($remainingAmount <= 0) break;

                $billRemaining = $bill->getRemainingAmount();
                $allocation = min($remainingAmount, $billRemaining);

                PaymentDetail::create([
                    'payment_id' => $payment->id,
                    'bill_id' => $bill->id,
                    'amount' => $allocation,
                ]);

                $bill->paid_amount += $allocation;

                if ($bill->paid_amount >= $bill->amount) {
                    $bill->status = 'paid';
                    $bill->paid_date = $meta['payment_date'] ?? now()->toDateString();
                } else {
                    $bill->status = 'partial';
                }

                $bill->save();

                $remainingAmount -= $allocation;
            }

            return $payment->load('details.bill');
        });
    }

    /**
     * Record a yearly payment (pay 12 months at once for a given year).
     */
    public function recordYearlyPayment(
        int $residentId,
        int $year,
        array $meta = []
    ): Payment {
        $bills = Bill::where('resident_id', $residentId)
            ->where('bill_year', $year)
            ->whereIn('status', ['unpaid', 'partial'])
            ->get();

        $totalAmount = $bills->sum(fn($b) => $b->getRemainingAmount());
        $billIds = $bills->pluck('id')->toArray();

        return $this->recordPayment($residentId, $billIds, $totalAmount, $meta);
    }
}
