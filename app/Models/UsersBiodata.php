<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UsersBiodata extends Model
{
    protected $table = 'users_biodata';
    protected $primaryKey = 'ubid';
    public $incrementing = true;
    protected $keyType = 'int';

    public const CREATED_AT = 'created_time';
    public const UPDATED_AT = 'updated_time';

    protected $fillable = [
        'uaid',
        'fullname',
        'nickname',
        'gender',
        'title_prefix',
        'title_suffix',
        'avatar_url',
        'banner_url',
        'profile_video_url',
        'birth_place',
        'birth_date',
        'nationality',
        'religion',
        'blood_type',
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
        'is_active',
        'family',
        'education',
        'work',
        'document',
        'bio',
        'notes_internal',
        'created_by',
        'updated_by'
    ];

    protected $casts = [
        'birth_date' => 'date',
        'is_active' => 'boolean',
        'family' => 'array',
        'education' => 'array',
        'work' => 'array',
        'document' => 'array',
    ];

    protected $appends = ['full_name_complete'];

    /*
    |--------------------------------------------------------------------------
    | RELATIONSHIP
    |--------------------------------------------------------------------------
    */

    public function user()
    {
        return $this->belongsTo(UserModel::class, 'uaid', 'uaid');
    }

    /*
    |--------------------------------------------------------------------------
    | ACCESSOR
    |--------------------------------------------------------------------------
    */

    public function getFullNameCompleteAttribute()
    {
        return trim(
            ($this->title_prefix ?? '') . ' ' .
            ($this->fullname ?? '') . ' ' .
            ($this->title_suffix ?? '')
        );
    }
}
