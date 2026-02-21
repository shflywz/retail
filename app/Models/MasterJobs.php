<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MasterJobs extends Model
{
    protected $table = 'master_job';
    protected $primaryKey = 'mjid';
    public $timestamps = false;

    protected $fillable = [
        'mjid',
        'mcid',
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
                'mjid as value',
                'name as label'
            ]);
    }
}
