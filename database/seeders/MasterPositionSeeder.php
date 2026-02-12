<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MasterPositionSeeder extends Seeder
{
    public function run(): void
    {
        $data = [

            // ===== INTERN =====
            ['Intern','INTERN','General',1,0,0],

            // ===== SUPPORT =====
            ['Office Boy','OB','Operations',2,0,0],
            ['Office Girl','OG','Operations',2,0,0],
            ['Helper','HELPER','Operations',2,0,0],
            ['Driver','DRIVER','Logistics',2,0,0],
            ['Messenger','MSG','Operations',2,0,0],

            // ===== STAFF =====
            ['Staff','STAFF','General',3,0,0],
            ['Admin Staff','ADM','Administration',3,0,0],
            ['Finance Staff','FIN-ST','Finance',3,0,0],
            ['HR Staff','HR-ST','HR',3,0,0],
            ['IT Staff','IT-ST','IT',3,0,0],
            ['Warehouse Staff','WH-ST','Logistics',3,0,0],
            ['Store Staff','STORE-ST','Retail',3,0,0],
            ['Cashier','CASH','Retail',3,0,0],
            ['Customer Service','CS','Service',3,0,0],

            // ===== SENIOR STAFF =====
            ['Senior Staff','SR-ST','General',4,0,0],
            ['Senior Analyst','SR-ANL','Analytics',4,0,0],
            ['Senior Accountant','SR-ACC','Finance',4,0,0],
            ['Senior Developer','SR-DEV','IT',4,0,0],

            // ===== SPECIALIST =====
            ['Specialist','SPEC','General',5,0,0],
            ['HR Specialist','HR-SP','HR',5,0,0],
            ['Finance Specialist','FIN-SP','Finance',5,0,0],
            ['Security Specialist','SEC-SP','Security',5,0,0],

            // ===== LEAD =====
            ['Team Lead','LEAD','General',7,1,0],
            ['Tech Lead','TECH-LEAD','IT',7,1,0],
            ['Shift Lead','SHIFT-LEAD','Operations',7,1,0],
            ['Store Lead','STORE-LEAD','Retail',7,1,0],

            // ===== SUPERVISOR =====
            ['Supervisor','SPV','General',9,1,0],
            ['Store Supervisor','STORE-SPV','Retail',9,1,0],
            ['Warehouse Supervisor','WH-SPV','Logistics',9,1,0],
            ['Production Supervisor','PROD-SPV','Operations',9,1,0],
            ['QA Supervisor','QA-SPV','Quality',9,1,0],

            // ===== MANAGER =====
            ['Manager','MGR','General',12,1,0],
            ['Store Manager','STORE-MGR','Retail',12,1,0],
            ['Branch Manager','BRANCH-MGR','Operations',12,1,0],
            ['HR Manager','HR-MGR','HR',12,1,0],
            ['Finance Manager','FIN-MGR','Finance',12,1,0],
            ['IT Manager','IT-MGR','IT',12,1,0],
            ['Marketing Manager','MKT-MGR','Marketing',12,1,0],
            ['Operations Manager','OPS-MGR','Operations',12,1,0],

            // ===== SENIOR MANAGER =====
            ['Senior Manager','SR-MGR','General',13,1,0],
            ['Regional Manager','REG-MGR','Operations',13,1,0],
            ['Area Manager','AREA-MGR','Retail',13,1,0],

            // ===== HEAD =====
            ['Department Head','DEPT-HEAD','Management',16,1,0],
            ['Division Head','DIV-HEAD','Management',17,1,0],

            // ===== GM =====
            ['General Manager','GM','Executive',18,1,1],

            // ===== DIRECTOR =====
            ['Director','DIR','Executive',20,1,1],
            ['Finance Director','FIN-DIR','Executive',20,1,1],
            ['HR Director','HR-DIR','Executive',20,1,1],
            ['IT Director','IT-DIR','Executive',20,1,1],
            ['Operations Director','OPS-DIR','Executive',20,1,1],

            // ===== VP =====
            ['Vice President','VP','Executive',23,1,1],
            ['Senior Vice President','SVP','Executive',24,1,1],
            ['Executive Vice President','EVP','Executive',25,1,1],

            // ===== C LEVEL =====
            ['CEO','CEO','Executive',29,1,1],
            ['COO','COO','Executive',26,1,1],
            ['CFO','CFO','Executive',26,1,1],
            ['CTO','CTO','Executive',26,1,1],
            ['CIO','CIO','Executive',26,1,1],
            ['CMO','CMO','Executive',26,1,1],
            ['CHRO','CHRO','Executive',26,1,1],

            // ===== BOARD =====
            ['Commissioner','COMM','Board',31,1,1],
            ['President Commissioner','PRES-COMM','Board',32,1,1],
            ['Board Member','BOARD','Board',30,1,1],

            // ===== OWNER =====
            ['Owner','OWNER','Ownership',33,1,1],
            ['Founder','FOUNDER','Ownership',34,1,1],
            ['Co-Founder','COFOUNDER','Ownership',35,1,1],
            ['Partner','PARTNER','Ownership',36,1,1],
            ['Advisor','ADVISOR','Governance',38,0,1],
        ];

        DB::table('master_position')->insert(
            array_map(fn($v)=>[
                'name'=>$v[0],
                'code'=>$v[1],
                'category'=>$v[2],
                'mlpid'=>$v[3],
                'is_managerial'=>$v[4],
                'is_executive'=>$v[5],
                'is_active'=>true,
                'created_by'=>1,
                'created_time'=>now(),
                'updated_by'=>null,
                'updated_time'=>null
            ],$data)
        );
    }
}
