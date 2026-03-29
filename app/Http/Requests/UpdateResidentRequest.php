<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateResidentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->isAdmin();
    }

    public function rules(): array
    {
        $rules = [
            'full_name' => ['required', 'string', 'max:255'],
            'phone' => ['nullable', 'string', 'max:20'],
            'ktp_photo' => ['nullable', 'image', 'max:2048'],
            'resident_type' => ['required', 'in:permanent,contract'],
            'marital_status' => ['required', 'in:married,single,divorced,widowed'],
            'is_active' => ['boolean'],
            'notes' => ['nullable', 'string', 'max:500'],
            // House reassignment (optional)
            'change_house' => ['boolean'],
            'house_option' => ['nullable', 'in:existing,new'],
            'start_date' => ['nullable', 'date'],
        ];

        if ($this->boolean('change_house')) {
            $rules['house_option'] = ['required', 'in:existing,new'];
            $rules['start_date'] = ['required', 'date'];

            if ($this->input('house_option') === 'existing') {
                $rules['new_house_id'] = ['required', 'exists:houses,id'];
            }
            if ($this->input('house_option') === 'new') {
                $rules['house_number'] = ['required', 'string', 'max:10', 'unique:houses,house_number,NULL,id,block,'.$this->input('block')];
                $rules['block'] = ['required', 'string', 'max:10'];
                $rules['house_type'] = ['required', 'in:permanent,contract,flexible'];
            }
        }

        return $rules;
    }

    public function messages(): array
    {
        return [
            'house_option.required' => 'Pilih opsi rumah.',
            'new_house_id.required' => 'Pilih salah satu rumah.',
            'house_number.required' => 'Nomor rumah wajib diisi.',
            'house_number.unique' => 'Nomor rumah sudah ada di blok tersebut.',
            'block.required' => 'Blok wajib dipilih.',
            'start_date.required' => 'Tanggal mulai menempati wajib diisi.',
        ];
    }
}
