<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('users_app', function (Blueprint $table) {
            // Primary Key
            $table->unsignedInteger('uaid')->autoIncrement();
            $table->primary('uaid');

            // Identity
            $table->string('email', 191);
            $table->unique('email');

            // Auth
            $table->string('password_hash', 255);
            $table->timestamp('email_verified_at')->nullable();

            // Login metadata (light audit only)
            $table->timestamp('last_login_at')->nullable();
            $table->string('last_login_ip', 45)->nullable();

            // Audit
            $table->unsignedInteger('created_by')->nullable();
            $table->timestamp('created_time')->useCurrent();

            $table->unsignedInteger('updated_by')->nullable();
            $table->timestamp('updated_time')->useCurrent()->useCurrentOnUpdate();

            // Soft delete (custom)
            $table->unsignedInteger('deleted_by')->nullable();
            $table->timestamp('deleted_time')->nullable();

            // Indexes for performance & safety
            $table->index('email');
            $table->index('deleted_time');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('users_app');
    }
};
