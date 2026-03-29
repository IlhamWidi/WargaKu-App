<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreResidentRequest extends FormRequest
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
            'ktp_photo' => ['required', 'image', 'max:2048'], // 2MB max, WAJIB
            'resident_type' => ['required', 'in:permanent,contract'],
            'marital_status' => ['required', 'in:married,single,divorced,widowed'],
            'is_active' => ['boolean'],
            'notes' => ['nullable', 'string', 'max:500'],

            // House assignment
            'house_option' => ['required', 'in:existing,new'],
            'start_date' => ['required', 'date'],

            // Optional: create user account for resident
            'create_account' => ['boolean'],
            'email' => ['required_if:create_account,1,true', 'nullable', 'email', 'unique:users,email'],
            'password' => ['required_if:create_account,1,true', 'nullable', 'string', 'min:8'],
        ];

        if ($this->input('house_option') === 'existing') {
            $rules['house_id'] = ['required', 'exists:houses,id'];
        }

        if ($this->input('house_option') === 'new') {
            $rules['house_number'] = ['required', 'string', 'max:10', 'unique:houses,house_number,NULL,id,block,'.$this->input('block')];
            $rules['block'] = ['required', 'string', 'max:10'];
            $rules['house_type'] = ['required', 'in:permanent,contract,flexible'];
        }

        return $rules;
    }

    public function messages(): array
    {
        return [
            'full_name.required' => 'Nama lengkap wajib diisi.',
            'resident_type.required' => 'Jenis penghuni wajib dipilih.',
            'ktp_photo.required' => 'Foto KTP wajib diunggah.',
            'ktp_photo.image' => 'Foto KTP harus berupa file gambar.',
            'ktp_photo.max' => 'Foto KTP maksimal 2MB.',
            'house_option.required' => 'Pilihan rumah wajib dipilih.',
            'house_id.required' => 'Pilih salah satu rumah yang tersedia.',
            'house_id.exists' => 'Rumah yang dipilih tidak ditemukan.',
            'house_number.required' => 'Nomor rumah wajib diisi.',
            'house_number.unique' => 'Nomor rumah sudah terdaftar di blok tersebut.',
            'block.required' => 'Blok wajib dipilih.',
            'house_type.required' => 'Tipe rumah wajib dipilih.',
            'start_date.required' => 'Tanggal mulai menempati wajib diisi.',
            'email.unique' => 'Email sudah digunakan.',
        ];
    }
}
