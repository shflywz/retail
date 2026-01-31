<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class LogAttemptLoginModel extends Model
{
    protected $table = 'log_attempt_login';
    protected $primaryKey = 'lalid';
    public $incrementing = true;
    protected $keyType = 'int';

    protected $fillable = [
        'uaid',
        'identity',
        'ip_address',
        'user_agent',
        'is_success',
        'fail_reason',
        'attempt_time',
    ];

    public $timestamps = false;
}
