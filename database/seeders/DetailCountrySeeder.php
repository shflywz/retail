<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;

class DetailCountrySeeder extends Seeder
{
    public function run(): void
    {
        $sqlPath = database_path('file/wilayah.sql');

        if (!File::exists($sqlPath)) {
            echo "File SQL tidak ditemukan di: $sqlPath";
            return;
        }

        $sql = File::get($sqlPath);

        DB::beginTransaction();

        try {
            // 1️⃣ Bersihkan tabel dulu
            DB::table('master_village')->truncate();
            DB::table('master_subdistrict')->truncate();
            DB::table('master_district')->truncate();
            DB::table('master_region')->truncate();

            // 2️⃣ Reset sequence PostgreSQL
            DB::statement("ALTER SEQUENCE master_village_idmv_seq RESTART WITH 1;");
            DB::statement("ALTER SEQUENCE master_subdistrict_idmsd_seq RESTART WITH 1;");
            DB::statement("ALTER SEQUENCE master_district_idmd_seq RESTART WITH 1;");
            DB::statement("ALTER SEQUENCE master_region_idmr_seq RESTART WITH 1;");

            // 3️⃣ Ambil semua INSERT statement
            preg_match_all("/INSERT INTO wilayah\s*\(kode,\s*nama\)\s*VALUES\s*(.+?);/is", $sql, $matches);

            if (empty($matches[1])) {
                throw new \Exception("Tidak ditemukan data INSERT dalam file SQL.");
            }

            foreach ($matches[1] as $valuesString) {
                // Ambil semua row dengan regex untuk menangani tanda kutip & spasi
                preg_match_all("/\('([^']+)','([^']+)'\)/", $valuesString, $rows, PREG_SET_ORDER);

                foreach ($rows as $row) {
                    $kode = $row[1];
                    $nama = $row[2];

                    $parts = explode('.', $kode);
                    $level = count($parts);

                    switch ($level) {
                        case 1:
                            DB::table('master_region')->insert([
                                'mcid' => 105,
                                'mrid' => $parts[0], // string, jangan cast int
                                'name' => $nama,
                                'is_active' => true,
                                'created_by' => 1,
                                'created_time' => now(),
                            ]);
                            break;
                        case 2:
                            DB::table('master_district')->insert([
                                'mrid' => $parts[0],
                                'mdid' => $parts[1],
                                'name' => $nama,
                                'is_active' => true,
                                'created_by' => 1,
                                'created_time' => now(),
                            ]);
                            break;
                        case 3:
                            DB::table('master_subdistrict')->insert([
                                'mrid' => $parts[0],
                                'mdid' => $parts[1],
                                'msdid' => $parts[2],
                                'name' => $nama,
                                'is_active' => true,
                                'created_by' => 1,
                                'created_time' => now(),
                            ]);
                            break;
                        case 4:
                            DB::table('master_village')->insert([
                                'mrid' => $parts[0],
                                'mdid' => $parts[1],
                                'msdid' => $parts[2],
                                'mvid' => $parts[3],
                                'name' => $nama,
                                'is_active' => true,
                                'created_by' => 1,
                                'created_time' => now(),
                            ]);
                            break;
                        default:
                            throw new \Exception("Level kode tidak dikenali: $kode");
                    }
                }
            }

            DB::commit();
            echo "Seeder hierarki wilayah berhasil dijalankan semua!";
        } catch (\Exception $e) {
            DB::rollBack();
            echo "Seeder gagal! Semua perubahan dibatalkan. Error: " . $e->getMessage() . "\n";
        }
    }
}
