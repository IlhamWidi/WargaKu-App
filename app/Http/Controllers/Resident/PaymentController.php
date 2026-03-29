<?php

namespace App\Http\Controllers\Resident;

use App\Http\Controllers\Controller;
use App\Models\Payment;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PaymentController extends Controller
{
    public function index(Request $request)
    {
        $resident = auth()->user()->resident;

        if (!$resident) {
            return Inertia::render('Resident/NoProfile');
        }

        $query = Payment::where('resident_id', $resident->id)
            ->with(['details.bill.house'])
            ->latest('payment_date');

        return Inertia::render('Resident/Payments/Index', [
            'payments' => $query->paginate(20)->withQueryString(),
        ]);
    }
}
