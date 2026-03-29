<?php

namespace App\Services;

use App\Models\Bill;
use App\Models\Expense;
use App\Models\Payment;
use Illuminate\Support\Facades\DB;

class ReportService
{
    /**
     * Get monthly financial summary.
     */
    public function getMonthlySummary(int $month, int $year): array
    {
        $totalIncome = Payment::whereMonth('payment_date', $month)
            ->whereYear('payment_date', $year)
            ->sum('total_amount');

        $totalExpense = Expense::whereMonth('expense_date', $month)
            ->whereYear('expense_date', $year)
            ->sum('amount');

        return [
            'month' => $month,
            'year' => $year,
            'total_income' => (float) $totalIncome,
            'total_expense' => (float) $totalExpense,
            'balance' => (float) ($totalIncome - $totalExpense),
        ];
    }

    /**
     * Get yearly financial summary (12 months).
     */
    public function getYearlySummary(int $year): array
    {
        $monthlyData = [];

        for ($m = 1; $m <= 12; $m++) {
            $monthlyData[] = $this->getMonthlySummary($m, $year);
        }

        $totalIncome = collect($monthlyData)->sum('total_income');
        $totalExpense = collect($monthlyData)->sum('total_expense');

        return [
            'year' => $year,
            'monthly' => $monthlyData,
            'total_income' => $totalIncome,
            'total_expense' => $totalExpense,
            'total_balance' => $totalIncome - $totalExpense,
        ];
    }

    /**
     * Get billing status overview for a given period.
     */
    public function getBillingStatusOverview(int $month, int $year): array
    {
        $bills = Bill::forPeriod($month, $year)
            ->with(['house', 'resident'])
            ->get();

        return [
            'total' => $bills->count(),
            'paid' => $bills->where('status', 'paid')->count(),
            'unpaid' => $bills->where('status', 'unpaid')->count(),
            'partial' => $bills->where('status', 'partial')->count(),
            'total_billed' => (float) $bills->sum('amount'),
            'total_collected' => (float) $bills->sum('paid_amount'),
            'total_outstanding' => (float) $bills->sum(fn($b) => $b->getRemainingAmount()),
            'collection_rate' => $bills->count() > 0
                ? round($bills->where('status', 'paid')->count() / $bills->count() * 100, 1)
                : 0,
        ];
    }

    /**
     * Get expense breakdown by category for a period.
     */
    public function getExpenseBreakdown(int $month, int $year): array
    {
        return Expense::whereMonth('expense_date', $month)
            ->whereYear('expense_date', $year)
            ->select('category', DB::raw('SUM(amount) as total'), DB::raw('COUNT(*) as count'))
            ->groupBy('category')
            ->get()
            ->map(fn($item) => [
                'category' => $item->category,
                'label' => Expense::CATEGORIES[$item->category] ?? $item->category,
                'total' => (float) $item->total,
                'count' => $item->count,
            ])
            ->toArray();
    }

    /**
     * Get expense breakdown by category for an entire year.
     */
    public function getYearlyExpenseBreakdown(int $year): array
    {
        return Expense::whereYear('expense_date', $year)
            ->select('category', DB::raw('SUM(amount) as total'), DB::raw('COUNT(*) as count'))
            ->groupBy('category')
            ->get()
            ->map(fn($item) => [
                'category' => $item->category,
                'label' => Expense::CATEGORIES[$item->category] ?? $item->category,
                'total' => (float) $item->total,
                'count' => $item->count,
            ])
            ->toArray();
    }

    /**
     * Get billing status overview for an entire year.
     */
    public function getYearlyBillingStatus(int $year): array
    {
        $bills = Bill::whereRaw('bill_year = ?', [$year])
            ->get();

        return [
            'total' => $bills->count(),
            'paid' => $bills->where('status', 'paid')->count(),
            'unpaid' => $bills->where('status', 'unpaid')->count(),
            'partial' => $bills->where('status', 'partial')->count(),
            'total_billed' => (float) $bills->sum('amount'),
            'total_collected' => (float) $bills->sum('paid_amount'),
            'total_outstanding' => (float) $bills->sum(fn($b) => $b->getRemainingAmount()),
            'collection_rate' => $bills->count() > 0
                ? round($bills->where('status', 'paid')->count() / $bills->count() * 100, 1)
                : 0,
        ];
    }

    /**
     * Get dashboard summary stats for admin.
     */
    public function getDashboardStats(): array
    {
        $currentMonth = now()->month;
        $currentYear = now()->year;

        $monthlySummary = $this->getMonthlySummary($currentMonth, $currentYear);
        $billingOverview = $this->getBillingStatusOverview($currentMonth, $currentYear);

        // Calculate total accumulated balance
        $totalAllIncome = (float) Payment::sum('total_amount');
        $totalAllExpense = (float) Expense::sum('amount');

        return [
            'current_month' => $monthlySummary,
            'billing' => $billingOverview,
            'total_accumulated_balance' => $totalAllIncome - $totalAllExpense,
            'houses' => [
                'total' => \App\Models\House::count(),
                'occupied' => \App\Models\House::occupied()->count(),
                'vacant' => \App\Models\House::vacant()->count(),
            ],
            'residents' => [
                'total' => \App\Models\Resident::count(),
                'active' => \App\Models\Resident::active()->count(),
                'permanent' => \App\Models\Resident::permanent()->count(),
                'contract' => \App\Models\Resident::contract()->count(),
            ],
        ];
    }
}
