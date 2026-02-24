<?php

namespace App\Modules\MasterPegawai\Presentation\Requests;

use Illuminate\Foundation\Http\FormRequest;

class MasterPegawaiRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name'       => 'nullable|string|max:100',
            'email'      => 'nullable|string|email|max:100',
            'tgl_lahir'  => 'nullable|string|max:50',
            'status'     => 'nullable|in:t,f,Active,Inactive',
            'jabatan'    => 'nullable|string|max:50',
            'posisi'     => 'nullable|string|max:50',
            'page'       => 'nullable|integer|min:1',
            'per_page'   => 'nullable|integer|min:1|max:100',
        ];
    }

    public function messages(): array
    {
        return [
            'status.in' => 'Status harus bernilai t, f, Active, atau Inactive',
        ];
    }

    /**
     * Ambil data validasi dari JSON body.
     * Method ini HARUS public karena override dari FormRequest.
     */
    public function validationData()
    {
        return $this->json()->all();
    }
}