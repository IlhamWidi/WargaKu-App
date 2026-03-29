<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePaymentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->isAdmin();
    }

    public function rules(): array
    {
        return [
            'resident_id' => ['required', 'exists:residents,id'],
            'bill_ids' => ['required', 'array', 'min:1'],
            'bill_ids.*' => ['exists:bills,id'],
            'total_amount' => ['required', 'numeric', 'min:1'],
            'payment_date' => ['required', 'date'],
            'payment_method' => ['required', 'in:cash,transfer,other'],
            'proof_file' => ['nullable', 'file', 'max:5120'], // 5MB max
            'notes' => ['nullable', 'string', 'max:500'],
        ];
    }

    public function messages(): array
    {
        return [
            'bill_ids.required' => 'Pilih minimal satu tagihan.',
            'total_amount.min' => 'Jumlah pembayaran minimal Rp 1.',
            'proof_file.max' => 'Bukti pembayaran maksimal 5MB.',
        ];
    }
}
