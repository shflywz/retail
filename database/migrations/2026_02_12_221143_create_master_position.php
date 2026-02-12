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
        Schema::create('master_position', function (Blueprint $table) {
            $table->unsignedInteger('mpid')->autoIncrement();
            $table->primary('mpid');
            $table->unsignedInteger('mlpid');
            $table->string('name');
            $table->string('code');
            $table->string('category');
            $table->boolean('is_managerial')->default(false);
            $table->boolean('is_executive')->default(false);
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('created_by')->nullable();
            $table->timestamp('created_time')->useCurrent();

            $table->unsignedInteger('updated_by')->nullable();
            $table->timestamp('updated_time')->nullable();

            $table->index(['code', 'category']);
            $table->index(['is_managerial', 'is_executive', 'is_active']);

            $table->foreign('mlpid')->references('mlpid')->on('master_levels')->restrictOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('master_position');
    }
};
