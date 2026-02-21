<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MasterJobsPositions extends Model
{
    protected $table = 'master_position';
    protected $primaryKey = 'mpid';
    public $timestamps = false;

    protected $fillable = [
        'mpid',
        'mlpid',
        'name'
    ];

    public static function searchActive($keyword = null, $limit = 10, $level = null, $id = null)
    {
        return self::query()
            ->where('is_active', true)
            ->when($keyword, fn($q) =>
                $q->where('name', 'ilike', "%{$keyword}%")
            )
            ->when($level, fn($q) =>
                $q->where('mlpid', $level)
            )
            ->orderBy('name')->limit($limit)
            ->get([
                'mlpid as value',
                'name as label'
            ]);
    }
}
