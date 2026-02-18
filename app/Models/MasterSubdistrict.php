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

    public static function searchActive($keyword = null, $limit = 10)
    {
        return self::query()
            ->where('is_active', true)
            ->when($keyword, fn($q) =>
                $q->where('name', 'ilike', "%{$keyword}%")
            )
            ->orderBy('name')->limit($limit)
            ->get([
                'msdid as value',
                'name as label'
            ]);
    }
}
