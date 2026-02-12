<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MasterFamilyRelationshipSeeder extends Seeder
{
    public function run(): void
    {
        $now = now();

        $data = [
            'Father','Mother','Son','Daughter','Brother','Sister','Husband','Wife','Spouse',
            'Grandfather','Grandmother','Grandparent','Grandson','Granddaughter','Grandchild',
            'Uncle','Aunt','Nephew','Niece','Cousin',
            'Stepfather','Stepmother','Stepson','Stepdaughter','Stepbrother','Stepsister',
            'Father-in-law','Mother-in-law','Son-in-law','Daughter-in-law','Brother-in-law','Sister-in-law',
            'Guardian','Legal Guardian','Foster Parent','Foster Child','Adoptive Father','Adoptive Mother','Adopted Child',
            'Partner','Domestic Partner','Relative','Other Relative','Non-relative','Caregiver','Emergency Contact',
            'Unknown','Other'
        ];

        DB::table('master_family_relationship')->insert(
            array_map(fn($v)=>[
                'name'=>$v,
                'is_active'=>true,
                'created_by'=>1,
                'created_time'=>$now
            ],$data)
        );
    }
}
