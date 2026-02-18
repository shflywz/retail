<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MasterCountry extends Model
{
    protected $table = 'master_country';
    protected $primaryKey = 'mcid';
    public $timestamps = false;

    protected $fillable = [
        'mcid',
        'code',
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
                'mcid as value',
                'name as label'
            ]);
    }
}
