<?php

namespace Database\Seeders;

use App\Models\Bill;
use App\Models\Expense;
use App\Models\House;
use App\Models\HouseOccupant;
use App\Models\Payment;
use App\Models\PaymentDetail;
use App\Models\Resident;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // ═══════════════════════════════════════════════
        // 1. CREATE ADMIN USERS
        // ═══════════════════════════════════════════════
        User::create([
            'name' => 'Super Admin',
            'email' => 'admin@wargaku.com',
            'password' => Hash::make('password'),
            'role' => 'super_admin',
            'email_verified_at' => now(),
        ]);

        User::create([
            'name' => 'Admin RT',
            'email' => 'rt@wargaku.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
            'email_verified_at' => now(),
        ]);

        // ═══════════════════════════════════════════════
        // 2. CREATE HOUSES (20 total: 15 permanent + 5 contract)
        // ═══════════════════════════════════════════════
        $houses = [];

        for ($i = 1; $i <= 10; $i++) {
            $houses[] = House::create([
                'house_number' => 'A-' . str_pad($i, 2, '0', STR_PAD_LEFT),
                'block' => 'Blok A',
                'house_type' => $i <= 8 ? 'permanent' : 'contract',
                'occupancy_status' => 'vacant',
            ]);
        }

        for ($i = 1; $i <= 10; $i++) {
            $houses[] = House::create([
                'house_number' => 'B-' . str_pad($i, 2, '0', STR_PAD_LEFT),
                'block' => 'Blok B',
                'house_type' => $i <= 7 ? 'permanent' : 'contract',
                'occupancy_status' => 'vacant',
            ]);
        }

        // ═══════════════════════════════════════════════
        // 3. CREATE RESIDENTS
        // ═══════════════════════════════════════════════
        $residentData = [
            ['name' => 'Budi Santoso', 'type' => 'permanent', 'marital' => 'married', 'phone' => '081234567001'],
            ['name' => 'Siti Rahma', 'type' => 'permanent', 'marital' => 'married', 'phone' => '081234567002'],
            ['name' => 'Ahmad Fauzi', 'type' => 'permanent', 'marital' => 'married', 'phone' => '081234567003'],
            ['name' => 'Dewi Lestari', 'type' => 'permanent', 'marital' => 'married', 'phone' => '081234567004'],
            ['name' => 'Hendra Wijaya', 'type' => 'permanent', 'marital' => 'married', 'phone' => '081234567005'],
            ['name' => 'Nur Halimah', 'type' => 'permanent', 'marital' => 'single', 'phone' => '081234567006'],
            ['name' => 'Roni Setiawan', 'type' => 'permanent', 'marital' => 'married', 'phone' => '081234567007'],
            ['name' => 'Linda Permata', 'type' => 'permanent', 'marital' => 'married', 'phone' => '081234567008'],
            ['name' => 'Agus Prasetyo', 'type' => 'permanent', 'marital' => 'married', 'phone' => '081234567009'],
            ['name' => 'Maya Sari', 'type' => 'permanent', 'marital' => 'single', 'phone' => '081234567010'],
            ['name' => 'Eko Nugroho', 'type' => 'permanent', 'marital' => 'married', 'phone' => '081234567011'],
            ['name' => 'Fitri Handayani', 'type' => 'permanent', 'marital' => 'married', 'phone' => '081234567012'],
            ['name' => 'Joko Susilo', 'type' => 'permanent', 'marital' => 'married', 'phone' => '081234567013'],
            ['name' => 'Rina Kusuma', 'type' => 'permanent', 'marital' => 'married', 'phone' => '081234567014'],
            ['name' => 'Dani Saputra', 'type' => 'permanent', 'marital' => 'single', 'phone' => '081234567015'],
            ['name' => 'Tommy Chandra', 'type' => 'contract', 'marital' => 'single', 'phone' => '081234567016'],
            ['name' => 'Ling Mei Hua', 'type' => 'contract', 'marital' => 'married', 'phone' => '081234567017'],
        ];

        $residents = [];
        foreach ($residentData as $data) {
            $email = strtolower(str_replace(' ', '.', $data['name'])) . '@mail.com';
            $user = User::create([
                'name' => $data['name'],
                'email' => $email,
                'password' => Hash::make('password'),
                'role' => 'resident',
                'email_verified_at' => now(),
            ]);
            $residents[] = Resident::create([
                'user_id' => $user->id,
                'full_name' => $data['name'],
                'phone' => $data['phone'],
                'resident_type' => $data['type'],
                'marital_status' => $data['marital'],
                'is_active' => true,
            ]);
        }

        // ═══════════════════════════════════════════════
        // 4. ASSIGN RESIDENTS TO HOUSES
        // ═══════════════════════════════════════════════
        for ($i = 0; $i < 15; $i++) {
            HouseOccupant::create([
                'house_id' => $houses[$i]->id,
                'resident_id' => $residents[$i]->id,
                'start_date' => Carbon::create(2024, 1, 1),
                'is_active' => true,
            ]);
            $houses[$i]->update(['occupancy_status' => 'occupied']);
        }

        HouseOccupant::create([
            'house_id' => $houses[8]->id,
            'resident_id' => $residents[15]->id,
            'start_date' => Carbon::create(2024, 6, 1),
            'is_active' => true,
        ]);
        $houses[8]->update(['occupancy_status' => 'occupied']);

        HouseOccupant::create([
            'house_id' => $houses[9]->id,
            'resident_id' => $residents[16]->id,
            'start_date' => Carbon::create(2024, 3, 1),
            'is_active' => true,
        ]);
        $houses[9]->update(['occupancy_status' => 'occupied']);

        // ═══════════════════════════════════════════════
        // 5. GENERATE BILLS FOR 2024-2025
        // ═══════════════════════════════════════════════
        $billTypes = ['security' => Bill::SECURITY_AMOUNT, 'cleaning' => Bill::CLEANING_AMOUNT];

        for ($year = 2024; $year <= 2025; $year++) {
            $maxMonth = $year === 2025 ? 3 : 12;
            for ($month = 1; $month <= $maxMonth; $month++) {
                foreach ($houses as $house) {
                    $shouldBill = false;
                    $residentId = null;

                    if ($house->house_type === 'permanent') {
                        $shouldBill = true;
                        $occupant = HouseOccupant::where('house_id', $house->id)->where('is_active', true)->first();
                        $residentId = $occupant?->resident_id;
                    } else {
                        $occupant = HouseOccupant::where('house_id', $house->id)
                            ->where('is_active', true)
                            ->where('start_date', '<=', Carbon::create($year, $month, 1))
                            ->first();
                        if ($occupant) {
                            $shouldBill = true;
                            $residentId = $occupant->resident_id;
                        }
                    }

                    if (!$shouldBill) continue;

                    foreach ($billTypes as $type => $amount) {
                        Bill::create([
                            'house_id' => $house->id,
                            'resident_id' => $residentId,
                            'bill_month' => $month,
                            'bill_year' => $year,
                            'bill_type' => $type,
                            'amount' => $amount,
                            'status' => 'unpaid',
                            'paid_amount' => 0,
                            'due_date' => Carbon::create($year, $month, 10),
                        ]);
                    }
                }
            }
        }

        // ═══════════════════════════════════════════════
        // 6. SIMULATE PAYMENTS
        // ═══════════════════════════════════════════════
        $admin = User::where('role', 'super_admin')->first();

        for ($month = 1; $month <= 11; $month++) {
            foreach ($residents as $index => $resident) {
                if ($index >= 15) continue;
                $bills = Bill::where('resident_id', $resident->id)
                    ->where('bill_year', 2024)->where('bill_month', $month)
                    ->where('status', 'unpaid')->get();
                if ($bills->isEmpty()) continue;
                $totalAmount = $bills->sum('amount');
                $payment = Payment::create([
                    'resident_id' => $resident->id, 'total_amount' => $totalAmount,
                    'payment_date' => Carbon::create(2024, $month, rand(5, 15)),
                    'payment_method' => collect(['cash', 'transfer'])->random(),
                    'recorded_by' => $admin->id,
                ]);
                foreach ($bills as $bill) {
                    PaymentDetail::create(['payment_id' => $payment->id, 'bill_id' => $bill->id, 'amount' => $bill->amount]);
                    $bill->update(['status' => 'paid', 'paid_amount' => $bill->amount, 'paid_date' => $payment->payment_date]);
                }
            }
        }

        for ($i = 0; $i < 10; $i++) {
            $bills = Bill::where('resident_id', $residents[$i]->id)
                ->where('bill_year', 2024)->where('bill_month', 12)->where('status', 'unpaid')->get();
            if ($bills->isEmpty()) continue;
            $payment = Payment::create([
                'resident_id' => $residents[$i]->id, 'total_amount' => $bills->sum('amount'),
                'payment_date' => Carbon::create(2024, 12, rand(5, 15)),
                'payment_method' => 'transfer', 'recorded_by' => $admin->id,
            ]);
            foreach ($bills as $bill) {
                PaymentDetail::create(['payment_id' => $payment->id, 'bill_id' => $bill->id, 'amount' => $bill->amount]);
                $bill->update(['status' => 'paid', 'paid_amount' => $bill->amount, 'paid_date' => $payment->payment_date]);
            }
        }

        foreach ([15, 16] as $ri) {
            $contractBills = Bill::where('resident_id', $residents[$ri]->id)->where('bill_year', 2024)->where('status', 'unpaid')->get();
            if ($contractBills->isEmpty()) continue;
            $payment = Payment::create([
                'resident_id' => $residents[$ri]->id, 'total_amount' => $contractBills->sum('amount'),
                'payment_date' => Carbon::create(2024, 12, 20), 'payment_method' => 'transfer',
                'notes' => 'Pembayaran sekaligus 2024', 'recorded_by' => $admin->id,
            ]);
            foreach ($contractBills as $bill) {
                PaymentDetail::create(['payment_id' => $payment->id, 'bill_id' => $bill->id, 'amount' => $bill->amount]);
                $bill->update(['status' => 'paid', 'paid_amount' => $bill->amount, 'paid_date' => $payment->payment_date]);
            }
        }

        // ═══════════════════════════════════════════════
        // 7. CREATE EXPENSES
        // ═══════════════════════════════════════════════
        $mn = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
        $recurring = [
            ['title' => 'Gaji Satpam', 'category' => 'security_salary', 'amount' => 2500000],
            ['title' => 'Token Listrik Pos', 'category' => 'electricity', 'amount' => 150000],
        ];

        for ($month = 1; $month <= 12; $month++) {
            foreach ($recurring as $exp) {
                Expense::create([
                    'title' => $exp['title']." - {$mn[$month-1]} 2024", 'amount' => $exp['amount'],
                    'expense_date' => Carbon::create(2024, $month, 25), 'category' => $exp['category'],
                    'expense_type' => 'recurring', 'recorded_by' => $admin->id,
                ]);
            }
        }
        for ($month = 1; $month <= 3; $month++) {
            foreach ($recurring as $exp) {
                Expense::create([
                    'title' => $exp['title']." - {$mn[$month-1]} 2025", 'amount' => $exp['amount'],
                    'expense_date' => Carbon::create(2025, $month, 25), 'category' => $exp['category'],
                    'expense_type' => 'recurring', 'recorded_by' => $admin->id,
                ]);
            }
        }

        $incidentals = [
            ['title' => 'Perbaikan Jalan Blok A', 'amount' => 5000000, 'date' => '2024-03-15', 'cat' => 'road_repair'],
            ['title' => 'Perbaikan Selokan Blok B', 'amount' => 3500000, 'date' => '2024-06-20', 'cat' => 'drainage_repair'],
            ['title' => 'Cat Ulang Gapura', 'amount' => 1200000, 'date' => '2024-08-10', 'cat' => 'maintenance'],
            ['title' => 'Pengadaan Tong Sampah', 'amount' => 800000, 'date' => '2024-04-05', 'cat' => 'operational'],
            ['title' => 'Perbaikan Pompa Air', 'amount' => 2000000, 'date' => '2024-09-12', 'cat' => 'maintenance'],
            ['title' => 'Pemasangan CCTV 4 Titik', 'amount' => 7500000, 'date' => '2024-11-01', 'cat' => 'operational'],
        ];

        foreach ($incidentals as $exp) {
            Expense::create([
                'title' => $exp['title'], 'amount' => $exp['amount'],
                'expense_date' => Carbon::parse($exp['date']), 'category' => $exp['cat'],
                'expense_type' => 'incidental', 'recorded_by' => $admin->id,
            ]);
        }
    }
}
