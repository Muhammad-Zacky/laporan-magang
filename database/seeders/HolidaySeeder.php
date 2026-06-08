<?php

namespace Database\Seeders;

use App\Models\Holiday;
use Illuminate\Database\Seeder;

class HolidaySeeder extends Seeder
{
    public function run(): void
    {
        $holidays = [
            [
                'tanggal' => '2026-02-17',
                'nama_libur' => 'Tahun Baru Imlek 2577 Kongzili',
                'jenis' => 'libur_nasional',
            ],
            [
                'tanggal' => '2026-03-19',
                'nama_libur' => 'Hari Suci Nyepi',
                'jenis' => 'libur_nasional',
            ],
            [
                'tanggal' => '2026-03-20',
                'nama_libur' => 'Cuti Bersama Hari Suci Nyepi',
                'jenis' => 'cuti_bersama',
            ],
            [
                'tanggal' => '2026-03-21',
                'nama_libur' => 'Hari Raya Idul Fitri 1447 H',
                'jenis' => 'libur_nasional',
            ],
            [
                'tanggal' => '2026-03-22',
                'nama_libur' => 'Hari Raya Idul Fitri 1447 H',
                'jenis' => 'libur_nasional',
            ],
            [
                'tanggal' => '2026-03-23',
                'nama_libur' => 'Cuti Bersama Hari Raya Idul Fitri 1447 H',
                'jenis' => 'cuti_bersama',
            ],
            [
                'tanggal' => '2026-03-24',
                'nama_libur' => 'Cuti Bersama Hari Raya Idul Fitri 1447 H',
                'jenis' => 'cuti_bersama',
            ],
            [
                'tanggal' => '2026-04-03',
                'nama_libur' => 'Wafat Yesus Kristus',
                'jenis' => 'libur_nasional',
            ],
            [
                'tanggal' => '2026-05-01',
                'nama_libur' => 'Hari Buruh Internasional',
                'jenis' => 'libur_nasional',
            ],
            [
                'tanggal' => '2026-05-14',
                'nama_libur' => 'Kenaikan Yesus Kristus',
                'jenis' => 'libur_nasional',
            ],
            [
                'tanggal' => '2026-05-15',
                'nama_libur' => 'Cuti Bersama Kenaikan Yesus Kristus',
                'jenis' => 'cuti_bersama',
            ],
            [
                'tanggal' => '2026-05-27',
                'nama_libur' => 'Hari Raya Idul Adha 1447 H',
                'jenis' => 'libur_nasional',
            ],
            [
                'tanggal' => '2026-05-28',
                'nama_libur' => 'Cuti Bersama Hari Raya Idul Adha 1447 H',
                'jenis' => 'cuti_bersama',
            ],
            [
                'tanggal' => '2026-06-01',
                'nama_libur' => 'Hari Lahir Pancasila',
                'jenis' => 'libur_nasional',
            ],
        ];

        foreach ($holidays as $holiday) {
            Holiday::updateOrCreate(
                ['tanggal' => $holiday['tanggal']],
                $holiday
            );
        }
    }
}
