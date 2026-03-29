<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreHouseRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->isAdmin();
    }

    public function rules(): array
    {
        return [
            'house_number' => ['required', 'string', 'max:10', 'unique:houses,house_number,NULL,id,block,'.$this->input('block')],
            'block' => ['nullable', 'string', 'max:10'],
            'house_type' => ['required', 'in:permanent,contract,flexible'],
            'occupancy_status' => ['required', 'in:occupied,vacant'],
            'notes' => ['nullable', 'string', 'max:500'],
        ];
    }

    public function messages(): array
    {
        return [
            'house_number.unique' => 'Nomor rumah sudah terdaftar.',
            'house_number.required' => 'Nomor rumah wajib diisi.',
        ];
    }
}
