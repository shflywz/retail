<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\ValidationException;

class ProfileUpdateRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'type' => ['required','string','in:biodata,family,education,work,document'],
            'data' => ['required','array']
        ];
    }

    protected function prepareForValidation(): void
    {
        if ($this->has('type')) {
            $this->merge([
                'type' => strtolower($this->input('type'))
            ]);
        }
    }

    public function withValidator($validator)
    {
        $validator->after(function ($validator) {

            $type = $this->input('type');
            $data = $this->input('data');

            $rules = match ($type) {

                // ================= BIODATA =================
                'biodata' => [
                    'fullname' => ['required','string','max:150'],
                    'nickname' => ['nullable','string','max:100'],
                    'gender' => ['nullable','in:M,F,O'],

                    'birth_place' => ['required','integer'],
                    'birth_date' => ['nullable','date'],

                    'nationality' => ['required','integer'],
                    'religion' => ['required','integer'],
                    'marital_status' => ['required','integer'],

                    'phone' => ['nullable','string','max:30'],
                    'mobile' => ['nullable','string','max:30'],

                    'country' => ['required','integer'],
                    'province' => ['required','integer'],
                    'city' => ['required','integer'],
                    'district' => ['required','integer'],
                    'village' => ['required','integer'],

                    'postal_code' => ['nullable','string','max:20'],
                    'address' => ['nullable','string'],

                    'title_prefix' => ['nullable','string','max:50'],
                    'title_suffix' => ['nullable','string','max:50'],
                    'blood_type' => ['nullable','string','max:3'],
                    'bio' => ['nullable','string'],
                ],

                // ================= FAMILY =================
                'family' => [
                    '*.name' => ['required','string','max:255'],
                    '*.relation' => ['required','string'],
                    '*.birth_date' => ['nullable','date']
                ],

                // ================= EDUCATION =================
                'education' => [
                    '*.school' => ['required','string'],
                    '*.degree' => ['nullable','string'],
                    '*.year' => ['nullable','integer']
                ],

                // ================= WORK =================
                'work' => [
                    '*.company' => ['required','string'],
                    '*.position' => ['required','string'],
                    '*.start' => ['nullable','date'],
                    '*.end' => ['nullable','date']
                ],

                // ================= DOCUMENT =================
                'document' => [
                    '*.name' => ['required','string'],
                    '*.url' => ['required','url']
                ],

                default => throw ValidationException::withMessages([
                    'type' => ['Type form tidak valid']
                ])
            };

            $v = validator($data, $rules);

            if ($v->fails()) {
                foreach ($v->errors()->toArray() as $key => $messages) {
                    foreach ($messages as $msg) {
                        $validator->errors()->add("data.$key", $msg);
                    }
                }
            }
        });
    }
}