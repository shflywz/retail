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
        Schema::create('master_village', function (Blueprint $table) {
            $table->unsignedInteger('idmv')->autoIncrement();
            $table->primary('idmv');
            $table->unsignedInteger('mrid');
            $table->unsignedInteger('mdid');
            $table->unsignedInteger('msdid');
            $table->unsignedInteger('mvid');
            $table->string('name');
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('created_by')->nullable();
            $table->timestamp('created_time')->useCurrent();

            $table->unsignedInteger('updated_by')->nullable();
            $table->timestamp('updated_time')->nullable();

            $table->index(['name', 'is_active']);

            // $table->foreign('mrid')->references('mrid')->on('master_region')->restrictOnDelete();
            // $table->foreign('mdid')->references('mdid')->on('master_district')->restrictOnDelete();
            // $table->foreign('msdid')->references('msdid')->on('master_subdistrict')->restrictOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('master_village');
    }
};
