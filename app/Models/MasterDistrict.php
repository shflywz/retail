<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MasterDistrict extends Model
{
    protected $table = 'master_district';
    protected $primaryKey = 'idmd';
    public $timestamps = false;

    protected $fillable = [
        'mrid',
        'mdid',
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
                'mdid as value',
                'name as label'
            ]);
    }
}
