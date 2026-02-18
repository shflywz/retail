<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MasterVillage extends Model
{
    protected $table = 'master_village';
    protected $primaryKey = 'idmv';
    public $timestamps = false;

    protected $fillable = [
        'mrid',
        'mdid',
        'msdid',
        'mvid',
        'name'
    ];

    public static function searchActive($keyword = null, $limit = 10)
    {
        return self::query()
            ->where('is_active', true)
            ->when($keyword, fn($q) =>
                $q->where('name', 'ilike', "%{$keyword}%")
            )
            ->orderBy('name')->limit($limit)
            ->get([
                'mvid as value',
                'name as label'
            ]);
    }
}
