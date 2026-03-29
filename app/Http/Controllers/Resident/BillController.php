<?php

namespace App\Http\Controllers\Resident;

use App\Http\Controllers\Controller;
use App\Models\Bill;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BillController extends Controller
{
    public function index(Request $request)
    {
        $resident = auth()->user()->resident;

        if (!$resident) {
            return Inertia::render('Resident/NoProfile');
        }

        $query = Bill::where('resident_id', $resident->id)
            ->with('house')
            ->when($request->year, fn($q, $y) => $q->where('bill_year', $y))
            ->when($request->status, fn($q, $s) => $q->where('status', $s))
            ->latest('bill_year')
            ->latest('bill_month');

        // Get available years from this resident's bills
        $years = Bill::where('resident_id', $resident->id)
            ->selectRaw('DISTINCT bill_year')
            ->orderByDesc('bill_year')
            ->pluck('bill_year')
            ->toArray();

        return Inertia::render('Resident/Bills/Index', [
            'bills' => $query->paginate(20)->withQueryString(),
            'filters' => $request->only(['year', 'status']),
            'years' => $years ?: [now()->year],
        ]);
    }
}
