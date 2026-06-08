<?php

namespace Database\Seeders;

use App\Models\Student;
use App\Models\Internship;
use Illuminate\Database\Seeder;

class InternshipSeeder extends Seeder
{
    public function run(): void
    {
        $student = Student::create([
            'nama' => 'Muhammad Zacky',
            'nim' => '2301093019',
            'program_studi' => 'D3 Manajemen Informatika',
            'jurusan' => 'Teknologi Informasi',
            'kampus' => 'Politeknik Negeri Padang',
            'tahun_ajaran' => '2025/2026',
        ]);

        Internship::create([
            'student_id' => $student->id,
            'nama_instansi' => 'PELINDO REGIONAL II TELUK BAYUR',
            'lokasi_instansi' => 'Teluk Bayur',
            'tanggal_mulai' => '2026-02-02',
            'tanggal_selesai' => '2026-06-02',
            'pembimbing_lapangan' => 'As',
            'dosen_pembimbing' => null,
            'judul_laporan' => 'Laporan Mingguan Praktek Kerja Lapangan',
        ]);
    }
}
