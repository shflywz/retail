<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        DB::statement("
            CREATE OR REPLACE VIEW view_biodata AS
            SELECT
                a.uaid AS id_user,
                a.email,
                b.fullname AS nama_lengkap,
                b.nickname AS nama_panggilan,
                b.gender,
                (CASE 
                    WHEN b.gender = 'M' THEN 'Laki - laki'
                    WHEN b.gender = 'F' THEN 'Perempuan'
                    ELSE NULL
                END) AS kelamin,
                b.title_prefix AS gelar_depan,
                b.title_suffix AS gelar_belakang,
                b.avatar_url AS foto_profil,
                b.banner_url AS foto_sampul,
                b.profile_video_url AS vidio_diri,
                b.birth_place,
                c.name AS tempat_lahir,
                TO_CHAR(b.birth_date, 'DD-MM-YYYY') AS tanggal_lahir,
                b.nationality,
                d.name AS nasional,
                b.religion,
                e.name AS agama,
                b.marital_status,
                f.name AS status_nikah,
                b.country,
                g.name AS negara,
                b.province,
                h.name AS provinsi,
                b.city,
                i.name AS kota,
                b.district,
                j.name AS kecamatan,
                b.village,
                k.name AS kelurahan,
                b.postal_code AS kode_pos,
                b.address AS alamat,
                b.family AS data_keluarga,
                b.education AS data_pendidikan,
                b.work AS data_pekerjaan,
                b.document AS data_dokumen,
                b.bio,
                b.notes_internal AS notes,
                b.is_active AS status,
                b.mobile AS no_hp,
                b.blood_type AS golongan_darah,
                b.work->'current'->0->>'employment_type' AS jabatan,
                b.work->'current'->0->>'employment_position' AS posisi
            FROM users_app a
            LEFT JOIN users_biodata b ON b.uaid = a.uaid
            LEFT JOIN master_district c ON c.idmd = b.birth_place
            LEFT JOIN master_country d ON d.mcid = b.nationality
            LEFT JOIN master_religion e ON e.mrid = b.religion
            LEFT JOIN master_marriage f ON f.mmid = b.marital_status
            LEFT JOIN master_country g ON g.mcid = b.country
            LEFT JOIN master_region h ON h.idmr = b.province
            LEFT JOIN master_district i ON i.idmd = b.city
            LEFT JOIN master_subdistrict j ON j.idmsd = b.district
            LEFT JOIN master_village k ON k.idmv = b.village
        ");
    }

    public function down(): void
    {
        DB::statement("DROP VIEW IF EXISTS view_biodata");
    }
};
