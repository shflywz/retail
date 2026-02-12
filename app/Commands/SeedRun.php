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
        'master_education' => \Database\Seeders\MasterEducationSeeder::class,
        'master_job' => \Database\Seeders\MasterJobSeeder::class,
        'master_religion' => \Database\Seeders\MasterReligionSeeder::class,
        'master_marriage' => \Database\Seeders\MasterMariageSeeder::class,
        'master_family_relationship' => \Database\Seeders\MasterFamilyRelationshipSeeder::class,
        'master_bank' => \Database\Seeders\MasterBankSeeder::class,
        'master_level' => \Database\Seeders\MasterLevelSeeder::class,
        'master_position' => \Database\Seeders\MasterPositionSeeder::class,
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
