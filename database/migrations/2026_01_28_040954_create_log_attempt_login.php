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
        Schema::create('log_attempt_login', function (Blueprint $table) {
            // Primary Key
            $table->unsignedInteger('lalid')->autoIncrement();
            $table->primary('lalid');

            // Relation (nullable for failed / unknown user)
            $table->unsignedInteger('uaid')->nullable();

            // Attempt context
            $table->string('identity', 191)->nullable(); 
            // email / username used at login (IMPORTANT for failed login)

            $table->string('ip_address', 45);
            $table->string('user_agent', 255)->nullable();

            // Result
            $table->boolean('is_success')->default(false);
            $table->string('fail_reason', 100)->nullable();
            // e.g: invalid_password, user_not_found, locked, token_expired

            // Timestamp
            $table->timestamp('attempt_time')->useCurrent();

            // Indexes (critical for detection)
            $table->index(['uaid', 'attempt_time']);
            $table->index(['ip_address', 'attempt_time']);
            $table->index(['is_success', 'attempt_time']);

            // Foreign key (soft relation)
            $table->foreign('uaid')->references('uaid')->on('users_app')->nullOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('log_attempt_login');
    }
};
