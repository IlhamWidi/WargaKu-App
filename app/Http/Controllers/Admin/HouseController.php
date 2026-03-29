<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreHouseRequest;
use App\Http\Requests\UpdateHouseRequest;
use App\Models\AuditLog;
use App\Models\House;
use App\Models\HouseOccupant;
use App\Models\Resident;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HouseController extends Controller
{
    public function index(Request $request)
    {
        $query = House::with(['activeOccupant.resident'])
            ->when($request->search, fn($q, $s) =>
                $q->where(function($q2) use ($s) {
                    $q2->where('house_number', 'like', "%{$s}%")
                       ->orWhere('block', 'like', "%{$s}%");
                })
            )
            ->when($request->type, fn($q, $t) => $q->where('house_type', $t))
            ->when($request->status, fn($q, $s) => $q->where('occupancy_status', $s))
            ->orderBy('block')
            ->orderBy('house_number');

        return Inertia::render('Admin/Houses/Index', [
            'houses' => $query->paginate(20)->withQueryString(),
            'filters' => $request->only(['search', 'type', 'status']),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Houses/Create');
    }

    public function store(StoreHouseRequest $request)
    {
        $data = $request->validated();
        $house = House::create($data);

        AuditLog::log('created', House::class, $house->id, null, $data, 'Rumah baru ditambahkan');

        return redirect()->route('admin.houses.index')
            ->with('success', 'Rumah berhasil ditambahkan.');
    }

    public function show(House $house)
    {
        $house->load([
            'occupants.resident',
            'activeOccupant.resident',
            'bills' => fn($q) => $q->latest('bill_year')->latest('bill_month')->limit(24),
        ]);

        return Inertia::render('Admin/Houses/Show', [
            'house' => $house,
            'availableResidents' => Resident::active()
                ->whereDoesntHave('activeOccupancy')
                ->select('id', 'full_name', 'resident_type')
                ->get(),
        ]);
    }

    public function edit(House $house)
    {
        return Inertia::render('Admin/Houses/Edit', [
            'house' => $house,
        ]);
    }

    public function update(UpdateHouseRequest $request, House $house)
    {
        $oldData = $house->toArray();
        $house->update($request->validated());

        AuditLog::log('updated', House::class, $house->id, $oldData, $request->validated(), 'Data rumah diubah');

        return redirect()->route('admin.houses.index')
            ->with('success', 'Data rumah berhasil diperbarui.');
    }

    public function destroy(House $house)
    {
        AuditLog::log('deleted', House::class, $house->id, $house->toArray(), null, 'Rumah dihapus');
        $house->delete();

        return redirect()->route('admin.houses.index')
            ->with('success', 'Rumah berhasil dihapus.');
    }

    /**
     * Assign a resident to this house (create occupancy).
     */
    public function assignResident(Request $request, House $house)
    {
        $request->validate([
            'resident_id' => ['required', 'exists:residents,id'],
            'start_date' => ['required', 'date'],
        ]);

        // Deactivate current occupant of this house if any
        if ($house->activeOccupant) {
            $house->activeOccupant->update([
                'is_active' => false,
                'end_date' => now()->toDateString(),
            ]);
        }

        // Deactivate the incoming resident's existing occupancy in another house
        $existingOccupancy = HouseOccupant::where('resident_id', $request->resident_id)
            ->where('is_active', true)
            ->first();
        if ($existingOccupancy) {
            $oldHouse = $existingOccupancy->house;
            $existingOccupancy->update([
                'is_active' => false,
                'end_date' => now()->toDateString(),
            ]);
            if ($oldHouse && $oldHouse->id !== $house->id) {
                $oldHouse->update(['occupancy_status' => 'vacant']);
            }
        }

        HouseOccupant::create([
            'house_id' => $house->id,
            'resident_id' => $request->resident_id,
            'start_date' => $request->start_date,
            'is_active' => true,
        ]);

        $house->update(['occupancy_status' => 'occupied']);

        AuditLog::log('assigned', House::class, $house->id, null, [
            'resident_id' => $request->resident_id,
            'start_date' => $request->start_date,
        ], 'Penghuni ditugaskan ke rumah');

        return back()->with('success', 'Penghuni berhasil ditugaskan.');
    }

    /**
     * Remove current occupant from house.
     */
    public function removeResident(House $house)
    {
        if ($house->activeOccupant) {
            $house->activeOccupant->update([
                'is_active' => false,
                'end_date' => now()->toDateString(),
            ]);
        }

        $house->update(['occupancy_status' => 'vacant']);

        AuditLog::log('removed_resident', House::class, $house->id, null, null, 'Penghuni dikeluarkan dari rumah');

        return back()->with('success', 'Penghuni berhasil dikeluarkan.');
    }
}
