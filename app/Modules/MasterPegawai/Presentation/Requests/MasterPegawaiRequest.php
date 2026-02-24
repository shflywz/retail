<?php

namespace App\Modules\MasterPegawai\Presentation\Requests;

use Illuminate\Foundation\Http\FormRequest;

class MasterPegawaiRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // Atur otorisasi sesuai kebutuhan
    }

    public function rules(): array
    {
        return [
            'name'       => 'nullable|string|max:100',
            'email'      => 'nullable|string|email|max:100',
            'tgl_lahir'  => 'nullable|string|max:50',
            'status'     => 'nullable|in:t,f,Active,Inactive', // menerima kedua format
            'jabatan'    => 'nullable|string|max:50',
            'posisi'     => 'nullable|string|max:50',
        ];
    }

    public function messages(): array
    {
        return [
            'status.in' => 'Status harus bernilai t, f, Active, atau Inactive',
        ];
    }
}