<?php

namespace App\Models;

use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Database\Eloquent\SoftDeletes;

class UserModel extends Authenticatable implements MustVerifyEmail
{
    use HasFactory, Notifiable, SoftDeletes;

    protected $table = 'users_app';
    protected $primaryKey = 'uaid';
    public $incrementing = true;
    protected $keyType = 'int';

    public const CREATED_AT = 'created_time';
    public const UPDATED_AT = 'updated_time';
    const DELETED_AT = 'deleted_time';
    const DELETED_BY = 'deleted_by';

    protected $fillable = [
        'name',
        'email',
        'password_hash',
    ];

    protected $hidden = [
        'password_hash',
    ];

    public function getAuthPassword(): string
    {
        return $this->password_hash;
    }

    public function biodata()
    {
        return $this->hasOne(UsersBiodata::class, 'uaid', 'uaid');
    }

}//END OF CLASS
