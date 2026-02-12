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
        Schema::create('master_bank', function (Blueprint $table) {
            $table->unsignedInteger('mbid')->autoIncrement();
            $table->primary('mbid');
            $table->string('code');
            $table->string('name');
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('created_by')->nullable();
            $table->timestamp('created_time')->useCurrent();

            $table->unsignedInteger('updated_by')->nullable();
            $table->timestamp('updated_time')->nullable();

            $table->index(['code', 'name', 'is_active']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('master_bank');
    }
};
