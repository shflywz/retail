<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MasterJobSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $data = [
                    'Belum/Tidak Bekerja','Mengurus Rumah Tangga','Pelajar/Mahasiswa','Pensiunan','Pegawai Negeri Sipil (PNS)',
                    'Tentara Nasional Indonesia (TNI)','Kepolisian RI (POLRI)','Perdagangan','Petani/Pekebun','Peternak',
                    'Nelayan/Perikanan','Industri','Konstruksi','Transportasi','Karyawan Swasta','Karyawan BUMN','Karyawan BUMD',
                    'Karyawan Honorer','Buruh Harian Lepas','Buruh Tani/Perkebunan','Buruh Nelayan/Perikanan','Buruh Peternakan',
                    'Pembantu Rumah Tangga','Tukang Cukur','Tukang Listrik','Tukang Batu','Tukang Kayu','Tukang Sol Sepatu',
                    'Tukang Las/Pandai Besi','Tukang Jahit','Tukang Gigi','Penata Rias','Penata Busana','Penata Rambut','Mekanik',
                    'Seniman','Tabib','Paraji','Perancang Busana','Penterjemah','Imam Masjid','Ustadz/Mubaligh','Pendeta','Pastor',
                    'Wartawan','Juru Masak','Promotor Acara','Anggota DPR-RI','Anggota DPD','Anggota BPK','Presiden','Wakil Presiden',
                    'Anggota Mahkamah Konstitusi','Anggota Kabinet/Kementerian','Duta Besar/Kepala Perwakilan','Gubernur','Wakil Gubernur',
                    'Bupati','Wakil Bupati','Walikota','Wakil Walikota','Anggota DPRD Provinsi','Anggota DPRD Kabupaten/Kota','Dosen','Guru',
                    'Pilot','Pengacara','Notaris','Arsitek','Akuntan','Konsultan','Dokter','Bidan','Perawat','Apoteker','Psikiater/Psikolog',
                    'Penyiar Televisi','Penyiar Radio','Pelaut','Peneliti','Sopir','Pialang','Paranormal','Pedagang','Perangkat Desa','Kepala Desa',
                    'Biarawati','Wiraswasta','Anggota Lembaga Tinggi Lainnya','Artis','Atlit','Chef','Manajer','Tenaga Tata Usaha','Operator',
                    'Pekerja Pengolahan/Kerajinan','Teknisi','Asisten Ahli','Lainnya'
                ];

        DB::table('master_job')->insert(
            array_map(fn($v)=>[
                'mcid' =>105,
                'name'=>$v,
                'is_active'=>true,
                'created_by'=>1,
                'created_time'=>now()
            ],$data)
        );
    }
}
