<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MasterEducationSeeder extends Seeder
{
    public function run(): void
    {
        $data = [
                    'Tidak/Belum Sekolah','Belum Tamat SD','SD/MI','SMP/MTs','SMA/MA','SMK','Diploma I','Diploma II','Diploma III',
                    'Diploma IV / S1','S1','S2'
                ];

        DB::table('master_job')->insert(
            array_map(fn($v)=>[
                'mcid' =>105,
                'name'=>$v,
                'is_active'=>true,
                'created_by'=>1,
                'created_time'=>now()
            ],$data)
        );
    }
}
