<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UserDevice extends Model
{
    protected $table = 'users_devices';
    protected $primaryKey = 'udid';
    public $incrementing = true;
    protected $keyType = 'int';

    protected $fillable = [
        'uaid',
        'device_id',
        'user_agent',
        'ip_address',
        'last_used_at',
    ];

    public $timestamps = false;
}
