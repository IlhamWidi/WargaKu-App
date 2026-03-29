<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateHouseRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->isAdmin();
    }

    public function rules(): array
    {
        return [
            'house_number' => ['required', 'string', 'max:10', Rule::unique('houses')->where('block', $this->input('block'))->ignore($this->route('house'))],
            'block' => ['nullable', 'string', 'max:10'],
            'house_type' => ['required', 'in:permanent,contract,flexible'],
            'occupancy_status' => ['required', 'in:occupied,vacant'],
            'notes' => ['nullable', 'string', 'max:500'],
        ];
    }
}
