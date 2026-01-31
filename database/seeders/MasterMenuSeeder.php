<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MasterMenuSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('master_menu')->truncate();

        $menus = [
            ['mmid' => 1, 'name' => 'System Core', 'icon' => 'settings'],
            ['mmid' => 2, 'name' => 'Master Data Global', 'icon' => 'database'],
            ['mmid' => 3, 'name' => 'Inventory & Supply Chain', 'icon' => 'warehouse'],
            ['mmid' => 4, 'name' => 'Sales & Channel', 'icon' => 'shopping-cart'],
            ['mmid' => 5, 'name' => 'Finance, Tax & Compliance', 'icon' => 'dollar-sign'],
            ['mmid' => 6, 'name' => 'People & Operations', 'icon' => 'users'],
            ['mmid' => 7, 'name' => 'Data, Analytics & Intelligence', 'icon' => 'bar-chart'],
            ['mmid' => 8, 'name' => 'Integration & Ecosystem', 'icon' => 'link'],
            ['mmid' => 9, 'name' => 'Industry Extension (Plugin)', 'icon' => 'puzzle-piece'],
        ];

        foreach ($menus as $index => $menu) {
            DB::table('master_menu')->insert([
                'mmid'          => $menu['mmid'],
                'name'          => $menu['name'],
                'icon'          => $menu['icon'],
                'sort_order'    => $index + 1,
                'is_active'     => true,
                'is_expandable' => true,
                'created_by'    => 1,
                'created_time'  => now(),
            ]);
        }
    }
}
