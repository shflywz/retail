<?php

namespace App\Modules\ControlPanel\Infrastructure\Persistence\Models;

use Illuminate\Database\Eloquent\Model;

class ControlPanelModel extends Model
{
    protected $table = 'control_panels';

    protected $fillable = [
        'name',
        'slug',
        'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];
}
