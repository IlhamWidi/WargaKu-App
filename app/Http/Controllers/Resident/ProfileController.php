<?php

namespace App\Http\Controllers\Resident;

use App\Http\Controllers\Controller;
use Inertia\Inertia;

class ProfileController extends Controller
{
    public function show()
    {
        $user = auth()->user();
        $resident = $user->resident;

        if (!$resident) {
            return Inertia::render('Resident/NoProfile');
        }

        $resident->load([
            'activeOccupancy.house',
            'occupancies.house',
        ]);

        return Inertia::render('Resident/Profile', [
            'resident' => $resident,
            'user' => $user,
        ]);
    }
}
