<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Services\ReportService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReportController extends Controller
{
    public function __construct(
        private ReportService $reportService
    ) {}

    public function index(Request $request)
    {
        $year = (int) ($request->year ?? now()->year);

        $yearly = $this->reportService->getYearlySummary($year);

        // Use the monthly array from the yearly summary for the detail table
        $monthlyDetail = $yearly['monthly'] ?? [];

        // Aggregate expense breakdown and billing status for the whole year
        $expenseBreakdown = $this->reportService->getYearlyExpenseBreakdown($year);
        $billingStatus = $this->reportService->getYearlyBillingStatus($year);

        return Inertia::render('Admin/Reports/Index', [
            'currentYear' => $year,
            'yearly' => $yearly,
            'monthlyDetail' => $monthlyDetail,
            'expenseBreakdown' => $expenseBreakdown,
            'billingStatus' => $billingStatus,
        ]);
    }
}
