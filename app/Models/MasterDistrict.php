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

    public static function searchActive($keyword = null, $limit = 10, $country = null, $region = null, $id = null)
    {
        return self::query()
            ->where('is_active', true)
            ->when($id, fn ($q) => $q->where('idmd', $id))
            ->when($region, fn ($q) => $q->where('mrid', $region))
            ->when($keyword, fn($q) =>
                $q->where('name', 'ilike', "%{$keyword}%")
            )
            ->orderBy('name')->limit($limit)
            ->get([
                'idmd as valueInsert',
                'mdid as value',
                'name as label'
            ]);
    }
}
