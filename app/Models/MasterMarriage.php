<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MasterMarriage extends Model
{
    protected $table = 'master_marriage';
    protected $primaryKey = 'mmid';
    public $timestamps = false;

    protected $fillable = [
        'mmid',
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
                'mmid as value',
                'name as label'
            ]);
    }
}
