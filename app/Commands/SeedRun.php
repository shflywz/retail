<?php

namespace App\Commands;

use Illuminate\Console\Command;

class SeedRun extends Command
{
    protected $signature = 'seed:run {seeder}';
    protected $description = 'Run a specific seeder using a short name';

    protected $availableSeeders = [
        'master_menu' => \Database\Seeders\MasterMenuSeeder::class,
        'master_submenu' => \Database\Seeders\MasterSubmenuSeeder::class,
        'hello_admin' => \Database\Seeders\UsersAppSeeder::class,
        'master_country' => \Database\Seeders\CountrySeeder::class,
        'master_country_detail' => \Database\Seeders\DetailCountrySeeder::class,
        'master_country_island' => \Database\Seeders\IslandCountrySeeder::class,
    ];

    public function handle()
    {
        $name = $this->argument('seeder');

        if (!isset($this->availableSeeders[$name])) {
            $this->error("Seeder '{$name}' not found!");
            return 1;
        }

        $this->call($this->availableSeeders[$name]);
        $this->info("Seeder '{$name}' successfully run!");
        return 0;
    }
}
