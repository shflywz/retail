<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MasterFamilyRelationshipSeeder extends Seeder
{
    public function run(): void
    {
        $data = [
            'Kepala Keluarga',
            'Suami',
            'Istri',
            'Anak',
            'Ayah',
            'Ibu',
            'Mertua',
            'Menantu',
            'Cucu',
            'Kakek',
            'Nenek',
            'Saudara',
            'Famili Lain',
            'Pembantu',
            'Lainnya'
        ];

        DB::table('master_family_relationship')->insert(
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
