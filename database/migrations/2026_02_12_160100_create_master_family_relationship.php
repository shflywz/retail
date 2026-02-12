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
        Schema::create('master_family_relationship', function (Blueprint $table) {
            $table->unsignedInteger('mfrid')->autoIncrement();
            $table->primary('mfrid');
            $table->unsignedInteger('mcid');
            $table->string('name');
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('created_by')->nullable();
            $table->timestamp('created_time')->useCurrent();

            $table->unsignedInteger('updated_by')->nullable();
            $table->timestamp('updated_time')->nullable();

            $table->index(['name', 'is_active']);

            $table->foreign('mcid')->references('mcid')->on('master_country')->restrictOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('master_family_relationship');
    }
};
