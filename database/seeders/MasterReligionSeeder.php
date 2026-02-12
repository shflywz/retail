<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MasterReligionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('master_religion')->insert([
            ['name'=>'Christianity','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Islam','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Hinduism','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Buddhism','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Judaism','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Sikhism','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Taoism','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Confucianism','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Shinto','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Baháʼí Faith','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Jainism','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Zoroastrianism','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Traditional/Indigenous Religion','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'African Traditional Religion','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Chinese Traditional Religion','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Native American Religion','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Aboriginal Spirituality','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Paganism','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Shamanism','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Animism','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'No Religion','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Atheist','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Agnostic','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Spiritual but not religious','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Other Religion','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ['name'=>'Prefer not to say','is_active'=>true,'created_by'=>1,'created_time'=>now()],
            ]);
    }
}
