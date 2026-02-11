<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;

class IslandCountrySeeder extends Seeder
{
    public function run(): void
    {
        $sqlPath = database_path('file/wilayah_pulau.sql');

        if (!File::exists($sqlPath)) {
            echo "File SQL tidak ditemukan di: $sqlPath";
            return;
        }

        $sql = File::get($sqlPath);

        DB::beginTransaction();

        try {
            // Ambil semua INSERT statement
            preg_match_all("/INSERT INTO wilayah_pulau\s*\(kode,\s*nama,\s*lat,\s*lng,\s*notes\)\s*VALUES\s*(.+?);/is", $sql, $matches);

            if (empty($matches[1])) {
                throw new \Exception("Tidak ditemukan data INSERT dalam file SQL.");
            }

            foreach ($matches[1] as $valuesString) {
                // Regex untuk menangkap masing-masing row: kode, nama, lat, lng, notes
                preg_match_all("/\('([^']+)','([^']*)','([^']*)','([^']*)','([^']*)'\)/", $valuesString, $rows, PREG_SET_ORDER);

                foreach ($rows as $row) {
                    $kodeFull = $row[1];      // misal: '11.01.40001'
                    $nama = $row[2];
                    $lat = $row[3] !== '' ? (float)$row[3] : null;
                    $lng = $row[4] !== '' ? (float)$row[4] : null;
                    $notes = $row[5] ?: null;

                    // Ambil 3 level pertama sebagai mrid/mdid/msdid
                    $parts = explode('.', $kodeFull);
                    $mrid = $parts[0] ?? null;
                    $mdid = $parts[1] ?? null;
                    $msdid = $parts[2] ?? null; // kita simpan level 3 sebagai msdid

                    DB::table('master_subdistrict')->insert([
                        'mrid' => $mrid,
                        'mdid' => $mdid,
                        'msdid' => $msdid,
                        'name' => $nama,
                        'is_active' => true,
                        'created_by' => 1,
                        'created_time' => now(),
                    ]);
                }
            }

            DB::commit();
            echo "Seeder pulau berhasil dijalankan semua!";
        } catch (\Exception $e) {
            DB::rollBack();
            echo "Seeder gagal! Semua perubahan dibatalkan. Error: " . $e->getMessage() . "\n";
        }
    }
}
