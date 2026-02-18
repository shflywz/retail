<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MasterReligion extends Model
{
    protected $table = 'master_religion';
    protected $primaryKey = 'mrid';
    public $timestamps = false;

    protected $fillable = [
        'mrid',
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
                'mrid as value',
                'name as label'
            ]);
    }
}
