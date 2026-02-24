<?php

namespace App\Modules\MasterPegawai\Infrastructure\Persistence\Models;

use Illuminate\Database\Eloquent\Model;

class MasterPegawaiModel extends Model
{
    /**
     * Nama tabel yang digunakan.
     */
    protected $table = 'users_biodata';

    /**
     * Kolom yang dapat diisi (mass assignable).
     */
    protected $fillable = [
        'name',
        'email',
        'phone',
        'status',
        'role',
        'tempat_lahir',
        'tanggal_lahir',
    ];

    /**
     * Kolom yang harus di-cast ke tipe data tertentu.
     */
    protected $casts = [
        'tanggal_lahir' => 'date',
        'created_at'    => 'datetime',
        'updated_at'    => 'datetime',
    ];

    /**
     * Accessor untuk birthInfo (jika ingin digunakan di controller atau view).
     */
    public function getBirthInfoAttribute(): string
    {
        return trim(($this->tempat_lahir ?? '') . ($this->tanggal_lahir ? ', ' . $this->tanggal_lahir->format('d M Y') : ''));
    }
}