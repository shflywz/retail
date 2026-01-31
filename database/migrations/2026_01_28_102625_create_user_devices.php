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
        Schema::create('users_devices', function (Blueprint $table) {
            $table->unsignedInteger('udid')->autoIncrement();
            $table->primary('udid');
            $table->unsignedInteger('uaid');
            $table->string('device_id', 64);
            $table->string('user_agent')->nullable();
            $table->string('ip_address', 45)->nullable();
            $table->timestamp('last_used_at')->useCurrent();

            $table->foreign('uaid')->references('uaid')->on('users_app')->onDelete('cascade');
            $table->unique(['uaid', 'device_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('users_devices');
    }
};
