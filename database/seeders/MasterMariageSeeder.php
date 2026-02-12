<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MasterMariageSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $data = ['Belum Kawin', 'Kawin', 'Cerai Hidup', 'Cerai Mati'];
        DB::table('master_marriage')->insert(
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
