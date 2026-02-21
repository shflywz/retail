<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MasterJobsLevels extends Model
{
    protected $table = 'master_levels';
    protected $primaryKey = 'mlpid';
    public $timestamps = false;

    protected $fillable = [
        'mlpid',
        'name'
    ];

    public static function searchActive($keyword = null, $limit = 10, $id = null)
    {
        return self::query()
            ->where('is_active', true)
            ->when($keyword, fn($q) =>
                $q->where('name', 'ilike', "%{$keyword}%")
            )
            ->orderBy('name')->limit($limit)
            ->get([
                'mlpid as value',
                'name as label'
            ]);
    }
}
