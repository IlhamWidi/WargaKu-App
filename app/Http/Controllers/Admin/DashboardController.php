<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Services\ReportService;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __construct(
        private ReportService $reportService
    ) {}

    public function index()
    {
        $stats = $this->reportService->getDashboardStats();
        $yearlyData = $this->reportService->getYearlySummary(now()->year);

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats,
            'yearlyData' => $yearlyData,
        ]);
    }
}
