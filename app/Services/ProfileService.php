<?php

namespace App\Services;

use App\Models\UsersBiodata;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class ProfileService
{
    public function update($user, array $payload): array
    {
        return DB::transaction(function () use ($user, $payload) {

            $biodata = $this->getOrCreateBiodata($user);

            match ($payload['type']) {
                'biodata'   => $this->updateBiodata($biodata, $payload['data'], $user),
                'family',
                'education',
                'work',
                'document'  => $this->updateJsonSection($biodata, $payload['type'], $payload['data'], $user),
                default     => $this->throwInvalidType()
            };

            return $this->successResponse($biodata);
        });
    }

    private function getOrCreateBiodata($user): UsersBiodata
    {
        return UsersBiodata::firstOrCreate(
            ['uaid' => $user->uaid],
            ['created_by' => $user->uaid]
        );
    }

    /**
     * UPDATE BIODATA TABLE COLUMN
     */
    private function updateBiodata(UsersBiodata $biodata, array $data, $user): void
    {
        $filtered = collect($data)
            ->only([
                'fullname',
                'nickname',
                'gender',
                'birth_place',
                'birth_date',
                'nationality',
                'religion',
                'marital_status',
                'phone',
                'mobile',
                'country',
                'province',
                'city',
                'district',
                'village',
                'postal_code',
                'address',
                'title_prefix',
                'title_suffix',
                'blood_type',
                'bio'
            ])
            ->filter(fn ($v) => !is_null($v))
            ->toArray();

        $filtered['updated_by'] = $user->uaid;

        $biodata->update($filtered);
    }

    /**
     * UPDATE JSON COLUMN
     */
    private function updateJsonSection(UsersBiodata $biodata, string $section, array $data, $user): void
    {
        $allowed = ['family','education','work','document'];

        if (!in_array($section, $allowed)) {
            $this->throwInvalidType();
        }

        // Hanya untuk document, pindahkan file ke storage/private
        if ($section === 'document') {
            foreach ($data as $docType => &$docs) {
                foreach ($docs as &$doc) {
                    if (!empty($doc['file']) && $doc['file'] instanceof \Illuminate\Http\UploadedFile) {
                        $file = $doc['file'];
                        $ext = $file->getClientOriginalExtension();

                        // simpan file di storage/private/{user_id}/{type}_{user_id}.{ext}
                        $path = $file->storeAs(
                            "private/{$user->id}",
                            "{$docType}_{$user->id}.{$ext}"
                        );

                        // ganti file_url dengan path storage
                        $doc['url'] = $path;

                        // hapus object file supaya JSON tersimpan bersih
                        unset($doc['file']);
                    }
                }
            }
        }

        $biodata->{$section} = $data;
        $biodata->updated_by = $user->uaid;
        $biodata->save();
    }

    private function successResponse(UsersBiodata $biodata): array
    {
        return [
            'status' => true,
            'message' => 'Profile berhasil diperbarui',
            'data' => $biodata->fresh()
        ];
    }

    private function throwInvalidType(): void
    {
        throw ValidationException::withMessages([
            'type' => ['Type form tidak valid']
        ]);
    }
}