<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MasterSubdistrict extends Model
{
    protected $table = 'master_subdistrict';
    protected $primaryKey = 'idmsd';
    public $timestamps = false;

    protected $fillable = [
        'mrid',
        'mdid',
        'msdid',
        'name'
    ];

    public static function searchActive($keyword = null, $limit = 10, $country = null, $region = null, $district = null, $id = null)
    {
        return self::query()
            ->where('is_active', true)
            ->when($id, fn ($q) => $q->where('idmsd', $id))
            ->when($region, fn ($q) => $q->where('mrid', $region))
            ->when($district, fn ($q) => $q->where('mdid', $district))
            ->when($keyword, fn($q) =>
                $q->where('name', 'ilike', "%{$keyword}%")
            )
            ->orderBy('name')->limit($limit)
            ->get([
                'idmsd as valueInsert',
                'msdid as value',
                'name as label'
            ]);
    }
}
