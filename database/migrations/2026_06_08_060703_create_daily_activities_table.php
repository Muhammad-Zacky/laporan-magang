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
        Schema::create('daily_activities', function (Blueprint $table) {
            $table->id();
            $table->foreignId('weekly_report_id')->constrained('weekly_reports')->cascadeOnDelete();

            $table->date('tanggal');
            $table->string('hari');

            $table->enum('jenis_hari', [
                'masuk',
                'libur_nasional',
                'cuti_bersama',
                'libur_instansi',
                'izin',
                'sakit'
            ])->default('masuk');

            $table->string('nama_libur')->nullable();

            $table->text('kegiatan')->nullable();
            $table->longText('langkah_kerja')->nullable();
            $table->longText('hasil')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('daily_activities');
    }
};
