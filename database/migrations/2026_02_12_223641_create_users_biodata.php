<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('users_biodata', function (Blueprint $table) {
            $table->unsignedBigInteger('ubid')->autoIncrement();
            $table->primary('ubid');
            $table->unsignedBigInteger('uaid')->unique();
            $table->string('fullname',150);
            $table->string('nickname',100)->nullable();
            $table->char('gender',1)->nullable()->comment('M F O');
            $table->string('title_prefix',50)->nullable();
            $table->string('title_suffix',50)->nullable();
            $table->text('avatar_url')->nullable();
            $table->text('banner_url')->nullable();
            $table->text('profile_video_url')->nullable();
            $table->unsignedBigInteger('birth_place');
            $table->date('birth_date')->nullable();
            $table->unsignedBigInteger('nationality');
            $table->unsignedBigInteger('religion');
            $table->string('blood_type',3)->nullable();
            $table->unsignedBigInteger('marital_status');

            /* CONTACT */
            $table->string('phone',30)->nullable();
            $table->string('mobile',30)->nullable();

            /* ADDRESS */
            $table->unsignedBigInteger('country');
            $table->unsignedBigInteger('province');
            $table->unsignedBigInteger('city');
            $table->unsignedBigInteger('district');
            $table->unsignedBigInteger('village');
            $table->string('postal_code',20)->nullable();
            $table->text('address')->nullable();

            /* FLAGS */
            $table->boolean('is_active')->default(true);

            /* JSONB */
            $table->jsonb('family')->nullable();
            $table->jsonb('education')->nullable();
            $table->jsonb('work')->nullable();
            $table->jsonb('document')->nullable();

            /* BIO */
            $table->text('bio')->nullable();
            $table->text('notes_internal')->nullable();

            /* AUDIT */
            $table->unsignedBigInteger('created_by')->nullable();
            $table->timestamp('created_time')->useCurrent();

            $table->unsignedBigInteger('updated_by')->nullable();
            $table->timestamp('updated_time')->nullable();

            /* INDEX */
            $table->index(['fullname','is_active']);
            $table->index(['city','country']);
            $table->index('gender');
            $table->index('birth_date');

            /* FK */
            $table->foreign('uaid')->references('uaid')->on('users_app')->restrictOnDelete();
            $table->foreign('birth_place')->references('idmd')->on('master_district')->restrictOnDelete();
            $table->foreign('nationality')->references('mcid')->on('master_country')->restrictOnDelete();
            $table->foreign('religion')->references('mrid')->on('master_religion')->restrictOnDelete();
            $table->foreign('marital_status')->references('mmid')->on('master_marriage')->restrictOnDelete();
            $table->foreign('country')->references('mcid')->on('master_country')->restrictOnDelete();
            $table->foreign('province')->references('idmr')->on('master_region')->restrictOnDelete();
            $table->foreign('city')->references('idmd')->on('master_district')->restrictOnDelete();
            $table->foreign('district')->references('idmsd')->on('master_subdistrict')->restrictOnDelete();
            $table->foreign('village')->references('idmv')->on('master_village')->restrictOnDelete();

        });

        /*
        |--------------------------------------------------------------------------
        | JSONB GIN INDEX (PostgreSQL only)
        |--------------------------------------------------------------------------
        */

        /* CHECK */
        DB::statement("ALTER TABLE users_biodata ADD CONSTRAINT chk_users_biodata_gender CHECK (gender IN ('M','F','O') OR gender IS NULL)");
        DB::statement('CREATE INDEX users_biodata_family_gin ON users_biodata USING GIN (family)');
        DB::statement('CREATE INDEX users_biodata_education_gin ON users_biodata USING GIN (education)');
        DB::statement('CREATE INDEX users_biodata_work_gin ON users_biodata USING GIN (work)');
        DB::statement('CREATE INDEX users_biodata_document_gin ON users_biodata USING GIN (document)');
    }

    public function down(): void
    {
        DB::statement('DROP INDEX IF EXISTS users_biodata_family_gin');
        DB::statement('DROP INDEX IF EXISTS users_biodata_education_gin');
        DB::statement('DROP INDEX IF EXISTS users_biodata_work_gin');
        DB::statement('DROP INDEX IF EXISTS users_biodata_document_gin');

        DB::statement("ALTER TABLE users_biodata DROP CONSTRAINT IF EXISTS chk_users_biodata_gender");

        Schema::dropIfExists('users_biodata');
    }
};
