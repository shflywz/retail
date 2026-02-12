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
        DB::table('master_marriage')->insert([
            ['name'=>'Single','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Married','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Divorced','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Widowed','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Separated','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Domestic Partnership','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Civil Union','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Cohabiting','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Engaged','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Annulled','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Unknown','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Prefer not to say','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Other','is_active'=>true,'created_by'=>1,'created_time'=>now()],
        ]);
    }
}
