<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CountrySeeder extends Seeder
{
    public function run(): void
    {
        $file = database_path('file/country.csv');

        if (!file_exists($file) || !is_readable($file)) {
            $this->command->error("File CSV tidak ditemukan atau tidak bisa dibaca: $file");
            return;
        }

        if (($handle = fopen($file, 'r')) !== false) {
            $header = fgetcsv($handle);

            while (($data = fgetcsv($handle)) !== false) {
                $row = array_combine($header, $data);

                DB::table('master_country')->insert([
                    'code' => $row['id'],
                    'name' => $row['value'],
                    'is_active' => true,
                    'created_by' => 1,
                    'created_time' => now(),
                ]);
            }

            fclose($handle);

            echo "Seeder countries berhasil dijalankan!\n";
        }
    }
}
