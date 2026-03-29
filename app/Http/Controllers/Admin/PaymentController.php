<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePaymentRequest;
use App\Models\AuditLog;
use App\Models\Bill;
use App\Models\Payment;
use App\Models\Resident;
use App\Services\PaymentService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PaymentController extends Controller
{
    public function __construct(
        private PaymentService $paymentService
    ) {}

    public function index(Request $request)
    {
        $query = Payment::with(['resident', 'recorder', 'details.bill.house'])
            ->when($request->search, fn($q, $s) =>
                $q->whereHas('resident', fn($rq) => $rq->where('full_name', 'like', "%{$s}%"))
            )
            ->when($request->method, fn($q, $m) => $q->where('payment_method', $m))
            ->when($request->month, fn($q, $m) => $q->whereMonth('payment_date', $m))
            ->when($request->year, fn($q, $y) => $q->whereYear('payment_date', $y))
            ->latest('payment_date');

        return Inertia::render('Admin/Payments/Index', [
            'payments' => $query->paginate(20)->withQueryString(),
            'filters' => $request->only(['search', 'method', 'month', 'year']),
        ]);
    }

    public function create(Request $request)
    {
        $residents = Resident::active()->with('activeOccupancy.house')->get();
        $unpaidBills = [];

        if ($request->resident_id) {
            $unpaidBills = Bill::where('resident_id', $request->resident_id)
                ->whereIn('status', ['unpaid', 'partial'])
                ->with('house')
                ->orderBy('bill_year')
                ->orderBy('bill_month')
                ->get();
        }

        return Inertia::render('Admin/Payments/Create', [
            'residents' => $residents,
            'unpaidBills' => $unpaidBills,
            'selectedResidentId' => $request->resident_id,
        ]);
    }

    public function store(StorePaymentRequest $request)
    {
        $meta = [
            'payment_date' => $request->payment_date,
            'payment_method' => $request->payment_method,
            'notes' => $request->notes,
        ];

        if ($request->hasFile('proof_file')) {
            $meta['proof_file'] = $request->file('proof_file')->store('payment-proofs', 'public');
        }

        $payment = $this->paymentService->recordPayment(
            $request->resident_id,
            $request->bill_ids,
            $request->total_amount,
            $meta
        );

        AuditLog::log('created', Payment::class, $payment->id, null, [
            'resident_id' => $request->resident_id,
            'total_amount' => $request->total_amount,
            'bill_ids' => $request->bill_ids,
        ], 'Pembayaran baru dicatat');

        return redirect()->route('admin.payments.index')
            ->with('success', 'Pembayaran berhasil dicatat.');
    }

    public function show(Payment $payment)
    {
        $payment->load(['resident', 'recorder', 'details.bill.house']);

        return Inertia::render('Admin/Payments/Show', [
            'payment' => $payment,
        ]);
    }
}
