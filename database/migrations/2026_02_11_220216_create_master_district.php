$table->unsignedInteger('mrid')->autoIncrement();
            $table->primary('mrid');
            $table->unsignedInteger('mcid')->nullable();
            $table->string('name');
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('created_by')->nullable();
            $table->timestamp('created_time')->useCurrent();

            $table->unsignedInteger('updated_by')->nullable();
            $table->timestamp('updated_time')->nullable();

            $table->index(['name', 'is_active']);

            $table->foreign('mcid')->references('mcid')->on('master_country')->restrictOnDelete();<?php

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
        Schema::create('master_district', function (Blueprint $table) {
            $table->unsignedInteger('idmd')->autoIncrement();
            $table->primary('idmd');
            $table->unsignedInteger('mrid');
            $table->unsignedInteger('mdid');
            $table->string('name');
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('created_by')->nullable();
            $table->timestamp('created_time')->useCurrent();

            $table->unsignedInteger('updated_by')->nullable();
            $table->timestamp('updated_time')->nullable();

            $table->index(['name', 'is_active']);

            // $table->foreign('mrid')->references('mrid')->on('master_region')->restrictOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('master_district');
    }
};
