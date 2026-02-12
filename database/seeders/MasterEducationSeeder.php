<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MasterEducationSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('master_education')->insert([
            ['mcid' => 105, 'name' => 'Tidak/Belum Sekolah',  'is_active' => true, 'created_by' => 1, 'created_time' => now()],
            ['mcid' => 105, 'name' => 'Belum Tamat SD',  'is_active' => true, 'created_by' => 1, 'created_time' => now()],
            ['mcid' => 105, 'name' => 'SD/MI',  'is_active' => true, 'created_by' => 1, 'created_time' => now()],
            ['mcid' => 105, 'name' => 'SMP/MTs',  'is_active' => true, 'created_by' => 1, 'created_time' => now()],
            ['mcid' => 105, 'name' => 'SMA/MA',  'is_active' => true, 'created_by' => 1, 'created_time' => now()],
            ['mcid' => 105, 'name' => 'SMK',  'is_active' => true, 'created_by' => 1, 'created_time' => now()],
            ['mcid' => 105, 'name' => 'Diploma I',  'is_active' => true, 'created_by' => 1, 'created_time' => now()],
            ['mcid' => 105, 'name' => 'Diploma II',  'is_active' => true, 'created_by' => 1, 'created_time' => now()],
            ['mcid' => 105, 'name' => 'Diploma III',  'is_active' => true, 'created_by' => 1, 'created_time' => now()],
            ['mcid' => 105, 'name' => 'Diploma IV / S1',  'is_active' => true, 'created_by' => 1, 'created_time' => now()],
            ['mcid' => 105, 'name' => 'S1', 'is_active' => true, 'created_by' => 1, 'created_time' => now()],
            ['mcid' => 105, 'name' => 'S2', 'is_active' => true, 'created_by' => 1, 'created_time' => now()],
        ]);
    }
}
