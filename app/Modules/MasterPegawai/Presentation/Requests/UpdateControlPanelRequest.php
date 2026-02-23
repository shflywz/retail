<?php

namespace App\Modules\ControlPanel\Presentation\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateControlPanelRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $id = $this->route('id');

        return [
            'name'      => ['required', 'string', 'max:255'],
            'slug'      => ['required', 'string', 'max:255', "unique:control_panels,slug,{$id}"],
            'is_active' => ['boolean'],
        ];
    }
}
