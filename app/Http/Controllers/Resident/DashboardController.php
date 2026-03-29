<?php

namespace App\Http\Controllers\Resident;

use App\Http\Controllers\Controller;
use App\Models\Bill;
use App\Models\Payment;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();
        $resident = $user->resident;

        if (!$resident) {
            return Inertia::render('Resident/NoProfile');
        }

        $resident->load(['activeOccupancy.house']);

        // Current month bills
        $currentBills = Bill::where('resident_id', $resident->id)
            ->where('bill_year', now()->year)
            ->where('bill_month', now()->month)
            ->with('house')
            ->get();

        // Outstanding bills
        $outstandingBills = Bill::where('resident_id', $resident->id)
            ->whereIn('status', ['unpaid', 'partial'])
            ->with('house')
            ->orderBy('bill_year')
            ->orderBy('bill_month')
            ->get();

        // Recent payments
        $recentPayments = Payment::where('resident_id', $resident->id)
            ->with('details.bill')
            ->latest('payment_date')
            ->limit(5)
            ->get();

        // Payment summary
        $totalPaid = Payment::where('resident_id', $resident->id)
            ->whereYear('payment_date', now()->year)
            ->sum('total_amount');
        $totalBilled = Bill::where('resident_id', $resident->id)->sum('amount');
        $totalOutstanding = $outstandingBills->sum(fn($b) => $b->getRemainingAmount());

        return Inertia::render('Resident/Dashboard', [
            'resident' => $resident,
            'currentBills' => $currentBills,
            'totalOutstanding' => (float) $totalOutstanding,
            'recentPayments' => $recentPayments,
            'summary' => [
                'unpaid_count' => $currentBills->where('status', 'unpaid')->count() + $currentBills->where('status', 'partial')->count(),
                'paid_count' => $currentBills->where('status', 'paid')->count(),
                'total_paid' => (float) $totalPaid,
                'total_billed' => (float) $totalBilled,
            ],
        ]);
    }
}
