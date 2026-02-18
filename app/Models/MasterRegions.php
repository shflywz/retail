<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MasterRegions extends Model
{
    protected $table = 'master_region';
    protected $primaryKey = 'idmr';
    public $timestamps = false;

    protected $fillable = [
        'mcid',
        'mrid',
        'name'
    ];

    public static function searchActive($keyword = null, $limit = 10, $country = null)
    {
        return self::query()
            ->where('is_active', true)
            ->where('mcid', $country)
            ->when($keyword, fn($q) =>
                $q->where('name', 'ilike', "%{$keyword}%")
            )
            ->orderBy('name')->limit($limit)
            ->get([
                'mrid as value',
                'name as label'
            ]);
    }
}
