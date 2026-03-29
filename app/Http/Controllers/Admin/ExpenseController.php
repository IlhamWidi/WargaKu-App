<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreExpenseRequest;
use App\Models\AuditLog;
use App\Models\Expense;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ExpenseController extends Controller
{
    public function index(Request $request)
    {
        $query = Expense::with('recorder')
            ->when($request->search, fn($q, $s) => $q->where('title', 'like', "%{$s}%"))
            ->when($request->category, fn($q, $c) => $q->where('category', $c))
            ->when($request->type, fn($q, $t) => $q->where('expense_type', $t))
            ->when($request->month, fn($q, $m) => $q->whereMonth('expense_date', $m))
            ->when($request->year, fn($q, $y) => $q->whereYear('expense_date', $y))
            ->latest('expense_date');

        return Inertia::render('Admin/Expenses/Index', [
            'expenses' => $query->paginate(20)->withQueryString(),
            'filters' => $request->only(['search', 'category', 'type', 'month', 'year']),
            'categories' => Expense::CATEGORIES,
            'types' => Expense::TYPES,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Expenses/Create', [
            'categories' => Expense::CATEGORIES,
            'types' => Expense::TYPES,
        ]);
    }

    public function store(StoreExpenseRequest $request)
    {
        $data = $request->validated();

        if ($request->hasFile('receipt_file')) {
            $data['receipt_file'] = $request->file('receipt_file')->store('expense-receipts', 'public');
        }

        $data['recorded_by'] = auth()->id();
        $expense = Expense::create($data);

        AuditLog::log('created', Expense::class, $expense->id, null, $data, 'Pengeluaran baru dicatat');

        return redirect()->route('admin.expenses.index')
            ->with('success', 'Pengeluaran berhasil dicatat.');
    }

    public function edit(Expense $expense)
    {
        return Inertia::render('Admin/Expenses/Edit', [
            'expense' => $expense,
            'categories' => Expense::CATEGORIES,
            'types' => Expense::TYPES,
        ]);
    }

    public function update(Request $request, Expense $expense)
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:1000'],
            'amount' => ['required', 'numeric', 'min:1'],
            'expense_date' => ['required', 'date'],
            'category' => ['required', 'in:security_salary,electricity,road_repair,drainage_repair,operational,maintenance,other'],
            'expense_type' => ['required', 'in:recurring,incidental'],
            'receipt_file' => ['nullable', 'file', 'max:5120'],
            'notes' => ['nullable', 'string', 'max:500'],
        ]);

        $oldData = $expense->toArray();

        if ($request->hasFile('receipt_file')) {
            if ($expense->receipt_file) {
                Storage::disk('public')->delete($expense->receipt_file);
            }
            $data['receipt_file'] = $request->file('receipt_file')->store('expense-receipts', 'public');
        }

        $expense->update($data);

        AuditLog::log('updated', Expense::class, $expense->id, $oldData, $data, 'Pengeluaran diubah');

        return redirect()->route('admin.expenses.index')
            ->with('success', 'Pengeluaran berhasil diperbarui.');
    }

    public function destroy(Expense $expense)
    {
        AuditLog::log('deleted', Expense::class, $expense->id, $expense->toArray(), null, 'Pengeluaran dihapus');

        if ($expense->receipt_file) {
            Storage::disk('public')->delete($expense->receipt_file);
        }

        $expense->delete();

        return redirect()->route('admin.expenses.index')
            ->with('success', 'Pengeluaran berhasil dihapus.');
    }
}
