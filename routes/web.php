<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\LandingController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\ChangePasswordController;
use App\Http\Controllers\Admin\DashboardController as AdminDashboard;
use App\Http\Controllers\Admin\ResidentController;
use App\Http\Controllers\Admin\HouseController;
use App\Http\Controllers\Admin\BillController;
use App\Http\Controllers\Admin\PaymentController as AdminPaymentController;
use App\Http\Controllers\Admin\ExpenseController;
use App\Http\Controllers\Admin\ReportController;
use App\Http\Controllers\Resident\DashboardController as ResidentDashboard;
use App\Http\Controllers\Resident\BillController as ResidentBillController;
use App\Http\Controllers\Resident\PaymentController as ResidentPaymentController;
use App\Http\Controllers\Resident\ProfileController;

// ─── Public ────────────────────────────────────────
Route::get('/', [LandingController::class, 'index'])->name('landing');

// ─── Auth ──────────────────────────────────────────
Route::middleware('guest')->group(function () {
    Route::get('/login', [LoginController::class, 'showLoginForm'])->name('login');
    Route::post('/login', [LoginController::class, 'login']);
});

Route::middleware('auth')->group(function () {
    Route::post('/logout', [LoginController::class, 'logout'])->name('logout');
    Route::get('/change-password', [ChangePasswordController::class, 'show'])->name('password.change');
    Route::put('/change-password', [ChangePasswordController::class, 'update'])->name('password.update');
});

// ─── Admin Routes ──────────────────────────────────
Route::middleware(['auth', 'role:admin,super_admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', [AdminDashboard::class, 'index'])->name('dashboard');

    // Residents
    Route::resource('residents', ResidentController::class);

    // Houses
    Route::resource('houses', HouseController::class);
    Route::post('houses/{house}/assign-resident', [HouseController::class, 'assignResident'])->name('houses.assign');
    Route::post('houses/{house}/remove-resident', [HouseController::class, 'removeResident'])->name('houses.remove');

    // Bills
    Route::get('bills', [BillController::class, 'index'])->name('bills.index');
    Route::post('bills/generate', [BillController::class, 'generate'])->name('bills.generate');
    Route::get('bills/{bill}', [BillController::class, 'show'])->name('bills.show');

    // Payments
    Route::get('payments', [AdminPaymentController::class, 'index'])->name('payments.index');
    Route::get('payments/create', [AdminPaymentController::class, 'create'])->name('payments.create');
    Route::post('payments', [AdminPaymentController::class, 'store'])->name('payments.store');
    Route::get('payments/{payment}', [AdminPaymentController::class, 'show'])->name('payments.show');

    // Expenses (no show route - no Show.jsx page)
    Route::resource('expenses', ExpenseController::class)->except('show');

    // Reports
    Route::get('reports', [ReportController::class, 'index'])->name('reports.index');
});

// ─── Resident Routes ───────────────────────────────
Route::middleware(['auth', 'role:resident'])->prefix('resident')->name('resident.')->group(function () {
    Route::get('/dashboard', [ResidentDashboard::class, 'index'])->name('dashboard');
    Route::get('/profile', [ProfileController::class, 'show'])->name('profile');
    Route::get('/bills', [ResidentBillController::class, 'index'])->name('bills.index');
    Route::get('/payments', [ResidentPaymentController::class, 'index'])->name('payments.index');
});
