<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;

class UsersAppSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('users_app')->insert([
            'email' => 'diansyah060997@gmail.com',
            'password_hash' => Hash::make('bismillah'), // password contoh
            'email_verified_at' => Carbon::now(),
            'last_login_at' => null,
            'last_login_ip' => null,
            'created_by' => null,
            'created_time' => Carbon::now(),
            'updated_by' => null,
            'updated_time' => Carbon::now(),
            'deleted_by' => null,
            'deleted_time' => null,
        ]);

        $this->command->info('User diansyah060997@gmail.com berhasil dibuat.');
    }
}
