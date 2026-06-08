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
        Schema::create('internships', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->constrained('students')->cascadeOnDelete();

            $table->string('nama_instansi');
            $table->string('lokasi_instansi')->nullable();
            $table->date('tanggal_mulai');
            $table->date('tanggal_selesai');

            $table->string('pembimbing_lapangan')->nullable();
            $table->string('dosen_pembimbing')->nullable();
            $table->string('judul_laporan')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('internships');
    }
};
