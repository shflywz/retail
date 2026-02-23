<?php

namespace App\Modules\ControlPanel\Presentation\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreControlPanelRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name'      => ['required', 'string', 'max:255'],
            'slug'      => ['required', 'string', 'max:255', 'unique:control_panels,slug'],
            'is_active' => ['boolean'],
        ];
    }
}
