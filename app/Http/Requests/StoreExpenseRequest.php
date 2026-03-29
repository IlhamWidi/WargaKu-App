<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreExpenseRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->isAdmin();
    }

    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:1000'],
            'amount' => ['required', 'numeric', 'min:1'],
            'expense_date' => ['required', 'date'],
            'category' => ['required', 'in:security_salary,electricity,road_repair,drainage_repair,operational,maintenance,other'],
            'expense_type' => ['required', 'in:recurring,incidental'],
            'receipt_file' => ['nullable', 'file', 'max:5120'],
            'notes' => ['nullable', 'string', 'max:500'],
        ];
    }

    public function messages(): array
    {
        return [
            'title.required' => 'Judul pengeluaran wajib diisi.',
            'amount.min' => 'Nominal minimal Rp 1.',
            'category.required' => 'Kategori wajib dipilih.',
        ];
    }
}
