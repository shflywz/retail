<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MasterLevelSeeder extends Seeder
{
    public function run(): void
    {
        $data = [
            [1,'Intern'],
            [2,'Support'],
            [3,'Staff'],
            [4,'Senior Staff'],
            [5,'Specialist'],
            [6,'Senior Specialist'],
            [7,'Lead'],
            [8,'Senior Lead'],
            [9,'Supervisor'],
            [10,'Senior Supervisor'],
            [11,'Assistant Manager'],
            [12,'Manager'],
            [13,'Senior Manager'],
            [14,'Head'],
            [15,'Section Head'],
            [16,'Department Head'],
            [17,'Division Head'],
            [18,'General Manager'],
            [19,'Senior General Manager'],
            [20,'Director'],
            [21,'Senior Director'],
            [22,'Executive Director'],
            [23,'Vice President'],
            [24,'Senior Vice President'],
            [25,'Executive Vice President'],
            [26,'C-Level'],
            [27,'Chief Officer'],
            [28,'President'],
            [29,'CEO'],
            [30,'Board'],
            [31,'Commissioner'],
            [32,'President Commissioner'],
            [33,'Owner'],
            [34,'Founder'],
            [35,'Co-Founder'],
            [36,'Partner'],
            [37,'Principal'],
            [38,'Advisor'],
            [39,'Consultant'],
            [40,'Independent Board']
        ];

        DB::table('master_levels')->insert(
            array_map(fn($v)=>[
                'name'=>$v[1],
                'level'=>$v[0],
                'is_active'=>true,
                'created_by'=>1,
                'created_time'=>now(),
                'updated_by'=>null,
                'updated_time'=>null
            ],$data)
        );
    }
}
