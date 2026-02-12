<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MasterBankSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $data = [
            '002' => 'Bank Rakyat Indonesia (BRI)',
            '008' => 'Bank Mandiri',
            '009' => 'Bank Negara Indonesia (BNI)',
            '011' => 'Bank Danamon',
            '013' => 'Bank Permata',
            '014' => 'Bank Central Asia (BCA)',
            '016' => 'Maybank Indonesia',
            '019' => 'Bank Panin',
            '022' => 'CIMB Niaga',
            '023' => 'UOB Indonesia',
            '028' => 'OCBC NISP',
            '037' => 'Artha Graha Internasional',
            '046' => 'DBS Indonesia',
            '047' => 'Resona Perdania',
            '048' => 'Mizuho Indonesia',
            '054' => 'Bank Capital Indonesia',
            '095' => 'JTrust Indonesia',
            '097' => 'Mayapada',
            '110' => 'BJB',
            '111' => 'Bank DKI',
            '112' => 'BPD DIY',
            '113' => 'Bank Jateng',
            '114' => 'Bank Jatim',
            '115' => 'BPD Jambi',
            '116' => 'Bank Aceh',
            '117' => 'Bank Sumut',
            '118' => 'Bank Nagari',
            '119' => 'Bank Riau Kepri',
            '120' => 'Bank Jago (Artos)',
            '121' => 'Bank Lampung',
            '122' => 'BPD Bali',
            '127' => 'Bank Banten',
            '133' => 'BPD NTB',
            '153' => 'Bank Sinarmas',
            '157' => 'Bank Maspion',
            '161' => 'Bank Ganesha',
            '200' => 'Bank BTN',
            '213' => 'Bank BTPN',
            '422' => 'BRI Syariah / BSI',
            '427' => 'BNI Syariah / BSI',
            '451' => 'Mandiri Syariah / BSI',
            '426' => 'Bank Mega',
            '441' => 'Bank Bukopin',
            '503' => 'Bank Nobu',
            '535' => 'SeaBank Indonesia',
            '536' => 'BCA Syariah',
            '542' => 'Bank Jago',
            '547' => 'BTPN Syariah',
            '567' => 'Allo Bank',
            '911' => 'Bank Aladin',
            '950' => 'Bank Commonwealth',
        ];

        DB::table('master_bank')->insert(
            array_map(
                fn($code, $name) => [
                    'code' => $code,
                    'name' => $name,
                    'is_active' => true,
                    'created_by' => 1,
                    'created_time' => now()
                ],
                array_keys($data),
                $data
            )
        );
    }
}
