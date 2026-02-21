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
                    'father' => ['array'],
                    'father.*.fullname' => ['required','string','max:255'],
                    'father.*.birth_date' => ['nullable','date'],
                    'father.*.email' => ['nullable','email'],
                    'father.*.phone' => ['nullable','string','max:30'],
                    'father.*.occupation' => ['nullable','string','max:100'],
                    'father.*.notes' => ['nullable','string'],

                    'mother' => ['array'],
                    'mother.*.fullname' => ['required','string','max:255'],
                    'mother.*.birth_date' => ['nullable','date'],
                    'mother.*.email' => ['nullable','email'],
                    'mother.*.phone' => ['nullable','string','max:30'],
                    'mother.*.occupation' => ['nullable','string','max:100'],
                    'mother.*.notes' => ['nullable','string'],

                    'spouse' => ['array'],
                    'spouse.*.fullname' => ['required','string','max:255'],
                    'spouse.*.birth_date' => ['nullable','date'],
                    'spouse.*.email' => ['nullable','email'],
                    'spouse.*.phone' => ['nullable','string','max:30'],
                    'spouse.*.occupation' => ['nullable','string','max:100'],
                    'spouse.*.notes' => ['nullable','string'],

                    'brother' => ['array'],
                    'brother.*.fullname' => ['required','string','max:255'],
                    'brother.*.birth_date' => ['nullable','date'],
                    'brother.*.email' => ['nullable','email'],
                    'brother.*.phone' => ['nullable','string','max:30'],
                    'brother.*.occupation' => ['nullable','string','max:100'],
                    'brother.*.notes' => ['nullable','string'],

                    'sister' => ['array'],
                    'sister.*.fullname' => ['required','string','max:255'],
                    'sister.*.birth_date' => ['nullable','date'],
                    'sister.*.email' => ['nullable','email'],
                    'sister.*.phone' => ['nullable','string','max:30'],
                    'sister.*.occupation' => ['nullable','string','max:100'],
                    'sister.*.notes' => ['nullable','string'],

                    'children' => ['array'],
                    'children.*.fullname' => ['required','string','max:255'],
                    'children.*.birth_date' => ['nullable','date'],
                    'children.*.email' => ['nullable','email'],
                    'children.*.phone' => ['nullable','string','max:30'],
                    'children.*.occupation' => ['nullable','string','max:100'],
                    'children.*.notes' => ['nullable','string'],
                ],

                // ================= EDUCATION =================
                'education' => [
                    'elementary' => ['array'],
                    'elementary.*.id' => ['required','uuid'],
                    'elementary.*.institution' => ['required','string','max:255'],
                    'elementary.*.major' => ['nullable','string','max:255'],
                    'elementary.*.degree' => ['nullable','string','max:255'],
                    'elementary.*.start_year' => ['nullable','integer','between:1900,' . date('Y')],
                    'elementary.*.end_year' => ['nullable','integer','between:1900,' . date('Y')],
                    'elementary.*.gpa' => ['nullable','regex:/^\d+(\.\d+)?$/'],
                    'elementary.*.is_graduated' => ['required','boolean'],
                    'elementary.*.notes' => ['nullable','string'],

                    'junior' => ['array'],
                    'junior.*.id' => ['required','uuid'],
                    'junior.*.institution' => ['required','string','max:255'],
                    'junior.*.major' => ['nullable','string','max:255'],
                    'junior.*.degree' => ['nullable','string','max:255'],
                    'junior.*.start_year' => ['nullable','integer','between:1900,' . date('Y')],
                    'junior.*.end_year' => ['nullable','integer','between:1900,' . date('Y')],
                    'junior.*.gpa' => ['nullable','regex:/^\d+(\.\d+)?$/'],
                    'junior.*.is_graduated' => ['required','boolean'],
                    'junior.*.notes' => ['nullable','string'],

                    'senior' => ['array'],
                    'senior.*.id' => ['required','uuid'],
                    'senior.*.institution' => ['required','string','max:255'],
                    'senior.*.major' => ['nullable','string','max:255'],
                    'senior.*.degree' => ['nullable','string','max:255'],
                    'senior.*.start_year' => ['nullable','integer','between:1900,' . date('Y')],
                    'senior.*.end_year' => ['nullable','integer','between:1900,' . date('Y')],
                    'senior.*.gpa' => ['nullable','regex:/^\d+(\.\d+)?$/'],
                    'senior.*.is_graduated' => ['required','boolean'],
                    'senior.*.notes' => ['nullable','string'],

                    'bachelor' => ['array'],
                    'bachelor.*.id' => ['required','uuid'],
                    'bachelor.*.institution' => ['required','string','max:255'],
                    'bachelor.*.major' => ['nullable','string','max:255'],
                    'bachelor.*.degree' => ['nullable','string','max:255'],
                    'bachelor.*.start_year' => ['nullable','integer','between:1900,' . date('Y')],
                    'bachelor.*.end_year' => ['nullable','integer','between:1900,' . date('Y')],
                    'bachelor.*.gpa' => ['nullable','regex:/^\d+(\.\d+)?$/'],
                    'bachelor.*.is_graduated' => ['required','boolean'],
                    'bachelor.*.notes' => ['nullable','string'],

                    'master' => ['array'],
                    'master.*.id' => ['required','uuid'],
                    'master.*.institution' => ['required','string','max:255'],
                    'master.*.major' => ['nullable','string','max:255'],
                    'master.*.degree' => ['nullable','string','max:255'],
                    'master.*.start_year' => ['nullable','integer','between:1900,' . date('Y')],
                    'master.*.end_year' => ['nullable','integer','between:1900,' . date('Y')],
                    'master.*.gpa' => ['nullable','regex:/^\d+(\.\d+)?$/'],
                    'master.*.is_graduated' => ['required','boolean'],
                    'master.*.notes' => ['nullable','string'],

                    'doctorate' => ['array'],
                    'doctorate.*.id' => ['required','uuid'],
                    'doctorate.*.institution' => ['required','string','max:255'],
                    'doctorate.*.major' => ['nullable','string','max:255'],
                    'doctorate.*.degree' => ['nullable','string','max:255'],
                    'doctorate.*.start_year' => ['nullable','integer','between:1900,' . date('Y')],
                    'doctorate.*.end_year' => ['nullable','integer','between:1900,' . date('Y')],
                    'doctorate.*.gpa' => ['nullable','regex:/^\d+(\.\d+)?$/'],
                    'doctorate.*.is_graduated' => ['required','boolean'],
                    'doctorate.*.notes' => ['nullable','string'],

                    'certification' => ['array'],
                    'certification.*.id' => ['required','uuid'],
                    'certification.*.institution' => ['required','string','max:255'],
                    'certification.*.major' => ['nullable','string','max:255'],
                    'certification.*.degree' => ['nullable','string','max:255'],
                    'certification.*.start_year' => ['nullable','integer','between:1900,' . date('Y')],
                    'certification.*.end_year' => ['nullable','integer','between:1900,' . date('Y')],
                    'certification.*.gpa' => ['nullable','regex:/^\d+(\.\d+)?$/'],
                    'certification.*.is_graduated' => ['required','boolean'],
                    'certification.*.notes' => ['nullable','string'],

                    'course' => ['array'],
                    'course.*.id' => ['required','uuid'],
                    'course.*.institution' => ['required','string','max:255'],
                    'course.*.major' => ['nullable','string','max:255'],
                    'course.*.degree' => ['nullable','string','max:255'],
                    'course.*.start_year' => ['nullable','integer','between:1900,' . date('Y')],
                    'course.*.end_year' => ['nullable','integer','between:1900,' . date('Y')],
                    'course.*.gpa' => ['nullable','regex:/^\d+(\.\d+)?$/'],
                    'course.*.is_graduated' => ['required','boolean'],
                    'course.*.notes' => ['nullable','string'],

                    'diploma' => ['array'],
                    'diploma.*.id' => ['required','uuid'],
                    'diploma.*.institution' => ['required','string','max:255'],
                    'diploma.*.major' => ['nullable','string','max:255'],
                    'diploma.*.degree' => ['nullable','string','max:255'],
                    'diploma.*.start_year' => ['nullable','integer','between:1900,' . date('Y')],
                    'diploma.*.end_year' => ['nullable','integer','between:1900,' . date('Y')],
                    'diploma.*.gpa' => ['nullable','regex:/^\d+(\.\d+)?$/'],
                    'diploma.*.is_graduated' => ['required','boolean'],
                    'diploma.*.notes' => ['nullable','string'],
                ],

                // ================= WORK =================
                'work' => [
                    'current' => ['array'],
                    'current.*.id' => ['required','uuid'],
                    'current.*.company' => ['required','string','max:255'],
                    'current.*.start_date' => ['nullable','date'],
                    'current.*.end_date' => ['nullable','date'],
                    'current.*.location' => ['nullable','string','max:255'],
                    'current.*.description' => ['nullable','string'],
                    'current.*.employment_type' => ['nullable','string','max:100'],
                    'current.*.currency' => ['nullable','string','max:10'],
                    'current.*.salary' => ['nullable','numeric'],
                    'current.*.notes' => ['nullable','string'],
                    'current.*.supervisor' => ['nullable','string','max:255'],
                    'current.*.reference_phone' => ['nullable','string','max:30'],

                    'past' => ['array'],
                    'past.*.id' => ['nullable','uuid'],
                    'past.*.company' => ['nullable','string','max:255'],
                    'past.*.start_date' => ['nullable','date'],
                    'past.*.end_date' => ['nullable','date'],
                    'past.*.location' => ['nullable','string','max:255'],
                    'past.*.description' => ['nullable','string'],
                    'past.*.employment_type' => ['nullable','string','max:100'],
                    'past.*.currency' => ['nullable','string','max:10'],
                    'past.*.salary' => ['nullable','numeric'],
                    'past.*.notes' => ['nullable','string'],
                    'past.*.supervisor' => ['nullable','string','max:255'],
                    'past.*.reference_phone' => ['nullable','string','max:30'],

                    'freelance' => ['array'],
                    'freelance.*.id' => ['nullable','uuid'],
                    'freelance.*.company' => ['nullable','string','max:255'],
                    'freelance.*.start_date' => ['nullable','date'],
                    'freelance.*.end_date' => ['nullable','date'],
                    'freelance.*.location' => ['nullable','string','max:255'],
                    'freelance.*.description' => ['nullable','string'],
                    'freelance.*.employment_type' => ['nullable','string','max:100'],
                    'freelance.*.currency' => ['nullable','string','max:10'],
                    'freelance.*.salary' => ['nullable','numeric'],
                    'freelance.*.notes' => ['nullable','string'],
                    'freelance.*.supervisor' => ['nullable','string','max:255'],
                    'freelance.*.reference_phone' => ['nullable','string','max:30'],

                    'internship' => ['array'],
                    'internship.*.id' => ['nullable','uuid'],
                    'internship.*.company' => ['nullable','string','max:255'],
                    'internship.*.start_date' => ['nullable','date'],
                    'internship.*.end_date' => ['nullable','date'],
                    'internship.*.location' => ['nullable','string','max:255'],
                    'internship.*.description' => ['nullable','string'],
                    'internship.*.employment_type' => ['nullable','string','max:100'],
                    'internship.*.currency' => ['nullable','string','max:10'],
                    'internship.*.salary' => ['nullable','numeric'],
                    'internship.*.notes' => ['nullable','string'],
                    'internship.*.supervisor' => ['nullable','string','max:255'],
                    'internship.*.reference_phone' => ['nullable','string','max:30'],
                ],

                // ================= DOCUMENT =================
                'document' => [
                    'custom' => ['array'],
                    'custom.*.id' => ['nullable','uuid'],
                    'custom.*.name' => ['nullable','string','max:255'],
                    'custom.*.file_url' => ['nullable','string','max:2048'],
                    'custom.*.file_type' => ['nullable','string','max:50'],
                    'custom.*.notes' => ['nullable','string'],
                    'custom.*.type' => ['nullable','string','max:50'],
                    'custom.*.issued_date' => ['nullable','date'],
                    'custom.*.expired_date' => ['nullable','date'],
                    'custom.*.number' => ['nullable','string','max:100'],
                    'custom.*.country' => ['nullable','string','max:100'],

                    'identity' => ['array'],
                    'identity.*.id' => ['nullable','uuid'],
                    'identity.*.name' => ['nullable','string','max:255'],
                    'identity.*.file_url' => ['nullable','string','max:2048'],
                    'identity.*.file_type' => ['nullable','string','max:50'],
                    'identity.*.notes' => ['nullable','string'],
                    'identity.*.type' => ['nullable','string','max:50'],
                    'identity.*.issued_date' => ['nullable','date'],
                    'identity.*.expired_date' => ['nullable','date'],
                    'identity.*.number' => ['nullable','string','max:100'],
                    'identity.*.country' => ['nullable','string','max:100'],

                    'npwp' => ['array'],
                    'npwp.*.id' => ['nullable','uuid'],
                    'npwp.*.name' => ['nullable','string','max:255'],
                    'npwp.*.file_url' => ['nullable','string','max:2048'],
                    'npwp.*.file_type' => ['nullable','string','max:50'],
                    'npwp.*.notes' => ['nullable','string'],
                    'npwp.*.type' => ['nullable','string','max:50'],
                    'npwp.*.issued_date' => ['nullable','date'],
                    'npwp.*.expired_date' => ['nullable','date'],
                    'npwp.*.number' => ['nullable','string','max:100'],
                    'npwp.*.country' => ['nullable','string','max:100'],

                    'passport' => ['array'],
                    'passport.*.id' => ['nullable','uuid'],
                    'passport.*.name' => ['nullable','string','max:255'],
                    'passport.*.file_url' => ['nullable','string','max:2048'],
                    'passport.*.file_type' => ['nullable','string','max:50'],
                    'passport.*.notes' => ['nullable','string'],
                    'passport.*.type' => ['nullable','string','max:50'],
                    'passport.*.issued_date' => ['nullable','date'],
                    'passport.*.expired_date' => ['nullable','date'],
                    'passport.*.number' => ['nullable','string','max:100'],
                    'passport.*.country' => ['nullable','string','max:100'],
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