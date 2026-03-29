<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Bill;
use App\Services\BillingService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BillController extends Controller
{
    public function __construct(
        private BillingService $billingService
    ) {}

    public function index(Request $request)
    {
        $query = Bill::with(['house', 'resident'])
            ->when($request->month, fn($q, $m) => $q->where('bill_month', $m))
            ->when($request->year, fn($q, $y) => $q->where('bill_year', $y))
            ->when($request->status, fn($q, $s) => $q->where('status', $s))
            ->when($request->type, fn($q, $t) => $q->where('bill_type', $t))
            ->when($request->search, fn($q, $s) =>
                $q->where(function($q2) use ($s) {
                    $q2->whereHas('house', fn($hq) => $hq->where('house_number', 'like', "%{$s}%"))
                       ->orWhereHas('resident', fn($rq) => $rq->where('full_name', 'like', "%{$s}%"));
                })
            )
            ->latest('bill_year')
            ->latest('bill_month');

        // Get available years from bills
        $years = Bill::selectRaw('DISTINCT bill_year')
            ->orderByDesc('bill_year')
            ->pluck('bill_year')
            ->toArray();

        return Inertia::render('Admin/Bills/Index', [
            'bills' => $query->paginate(20)->withQueryString(),
            'filters' => $request->only(['month', 'year', 'status', 'type', 'search']),
            'years' => $years ?: [now()->year],
            'summary' => $request->month && $request->year
                ? $this->billingService->getPeriodSummary((int)$request->month, (int)$request->year)
                : null,
        ]);
    }

    /**
     * Generate bills for a specific month/year.
     */
    public function generate(Request $request)
    {
        $request->validate([
            'month' => ['required', 'integer', 'min:1', 'max:12'],
            'year' => ['required', 'integer', 'min:2020', 'max:2099'],
        ]);

        $result = $this->billingService->generateMonthlyBills(
            (int) $request->month,
            (int) $request->year
        );

        return back()->with('success',
            "Tagihan berhasil dibuat: {$result['generated']} baru, {$result['skipped']} dilewati."
        );
    }

    public function show(Bill $bill)
    {
        $bill->load(['house', 'resident', 'paymentDetails.payment']);

        return Inertia::render('Admin/Bills/Show', [
            'bill' => $bill,
        ]);
    }
}
