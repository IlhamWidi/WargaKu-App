<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreResidentRequest;
use App\Http\Requests\UpdateResidentRequest;
use App\Models\AuditLog;
use App\Models\House;
use App\Models\HouseOccupant;
use App\Models\Resident;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ResidentController extends Controller
{
    public function index(Request $request)
    {
        $query = Resident::with(['user', 'activeOccupancy.house'])
            ->when($request->search, fn($q, $s) => $q->where('full_name', 'like', "%{$s}%"))
            ->when($request->type, fn($q, $t) => $q->where('resident_type', $t))
            ->when($request->status !== null && $request->status !== '', fn($q) =>
                $q->where('is_active', $request->status === 'active')
            )
            ->latest();

        return Inertia::render('Admin/Residents/Index', [
            'residents' => $query->paginate(15)->withQueryString(),
            'filters' => $request->only(['search', 'type', 'status']),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Residents/Create', [
            'vacantHouses' => House::where('occupancy_status', 'vacant')
                ->orderBy('block')
                ->orderBy('house_number')
                ->select('id', 'house_number', 'block', 'house_type')
                ->get(),
        ]);
    }

    public function store(StoreResidentRequest $request)
    {
        $data = $request->validated();

        return DB::transaction(function () use ($request, $data) {
            // Handle KTP photo upload (required)
            $data['ktp_photo'] = $request->file('ktp_photo')->store('ktp-photos', 'public');

            // Create user account if requested
            $userId = null;
            if ($request->boolean('create_account') && $request->email) {
                $user = User::create([
                    'name' => $data['full_name'],
                    'email' => $data['email'],
                    'password' => Hash::make($data['password']),
                    'role' => 'resident',
                ]);
                $userId = $user->id;
            }

            // Clean non-resident fields before creating
            $houseOption = $data['house_option'];
            $houseId = $data['house_id'] ?? null;
            $startDate = $data['start_date'];

            unset(
                $data['create_account'], $data['email'], $data['password'],
                $data['house_option'], $data['house_id'], $data['start_date'],
                $data['house_number'], $data['block'], $data['house_type']
            );
            $data['user_id'] = $userId;

            $resident = Resident::create($data);

            // Handle house assignment
            if ($houseOption === 'new') {
                $house = House::create([
                    'house_number' => $request->input('house_number'),
                    'block' => $request->input('block'),
                    'house_type' => $request->input('house_type'),
                    'occupancy_status' => 'occupied',
                ]);
                $houseId = $house->id;
            } else {
                House::where('id', $houseId)->update(['occupancy_status' => 'occupied']);
            }

            HouseOccupant::create([
                'house_id' => $houseId,
                'resident_id' => $resident->id,
                'start_date' => $startDate,
                'is_active' => true,
            ]);

            AuditLog::log('created', Resident::class, $resident->id, null, $data, 'Penghuni baru ditambahkan dan ditugaskan ke rumah');

            return redirect()->route('admin.residents.index')
                ->with('success', 'Penghuni berhasil ditambahkan dan ditugaskan ke rumah.');
        });
    }

    public function show(Resident $resident)
    {
        $resident->load([
            'user',
            'occupancies.house',
            'bills' => fn($q) => $q->latest('bill_year')->latest('bill_month'),
            'payments.details.bill',
        ]);

        return Inertia::render('Admin/Residents/Show', [
            'resident' => $resident,
        ]);
    }

    public function edit(Resident $resident)
    {
        $resident->load('activeOccupancy.house');

        return Inertia::render('Admin/Residents/Edit', [
            'resident' => $resident,
            'currentHouse' => $resident->activeOccupancy?->house,
            'vacantHouses' => House::where('occupancy_status', 'vacant')
                ->orderBy('block')
                ->orderBy('house_number')
                ->select('id', 'house_number', 'block', 'house_type')
                ->get(),
        ]);
    }

    public function update(UpdateResidentRequest $request, Resident $resident)
    {
        return DB::transaction(function () use ($request, $resident) {
            $oldData = $resident->toArray();
            $data = $request->validated();

            if ($request->hasFile('ktp_photo')) {
                if ($resident->ktp_photo) {
                    Storage::disk('public')->delete($resident->ktp_photo);
                }
                $data['ktp_photo'] = $request->file('ktp_photo')->store('ktp-photos', 'public');
            }

            // Handle house reassignment
            $changeHouse = $data['change_house'] ?? false;
            $houseOption = $data['house_option'] ?? null;
            $newHouseId = $data['new_house_id'] ?? null;
            $startDate = $data['start_date'] ?? now()->toDateString();

            unset($data['change_house'], $data['house_option'], $data['new_house_id'], $data['start_date'],
                  $data['house_number'], $data['block'], $data['house_type']);

            $resident->update($data);

            if ($changeHouse && $houseOption) {
                // Deactivate current occupancy
                $currentOccupancy = $resident->activeOccupancy;
                if ($currentOccupancy) {
                    $oldHouse = $currentOccupancy->house;
                    $currentOccupancy->update([
                        'is_active' => false,
                        'end_date' => now()->toDateString(),
                    ]);
                    if ($oldHouse) {
                        $oldHouse->update(['occupancy_status' => 'vacant']);
                    }
                }

                // Assign to new house
                if ($houseOption === 'new') {
                    $house = House::create([
                        'house_number' => $request->input('house_number'),
                        'block' => $request->input('block'),
                        'house_type' => $request->input('house_type'),
                        'occupancy_status' => 'occupied',
                    ]);
                    $newHouseId = $house->id;
                } else {
                    House::where('id', $newHouseId)->update(['occupancy_status' => 'occupied']);
                }

                HouseOccupant::create([
                    'house_id' => $newHouseId,
                    'resident_id' => $resident->id,
                    'start_date' => $startDate,
                    'is_active' => true,
                ]);
            }

            AuditLog::log('updated', Resident::class, $resident->id, $oldData, $data, 'Data penghuni diubah');

            return redirect()->route('admin.residents.index')
                ->with('success', 'Data penghuni berhasil diperbarui.');
        });
    }

    public function destroy(Resident $resident)
    {
        // Clean up active occupancy before deletion
        $activeOccupancy = $resident->activeOccupancy;
        if ($activeOccupancy) {
            $house = $activeOccupancy->house;
            $activeOccupancy->update([
                'is_active' => false,
                'end_date' => now()->toDateString(),
            ]);
            if ($house) {
                $house->update(['occupancy_status' => 'vacant']);
            }
        }

        AuditLog::log('deleted', Resident::class, $resident->id, $resident->toArray(), null, 'Penghuni dihapus');

        $resident->delete();

        return redirect()->route('admin.residents.index')
            ->with('success', 'Penghuni berhasil dihapus.');
    }
}
