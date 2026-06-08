<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Laporan Mingguan PKL</title>

    <style>
        @page {
            margin: 1.5cm;
        }

        body {
            font-family: "Times New Roman", Times, serif;
            font-size: 12px;
            color: #000;
        }

        /*
        |--------------------------------------------------------------------------
        | COVER
        |--------------------------------------------------------------------------
        */

        .cover {
            text-align: center;
            page-break-after: always;
            padding-top: 28px;
        }

        .cover-title {
            font-size: 16px;
            font-weight: bold;
            text-transform: uppercase;
            margin-top: 12px;
            margin-bottom: 72px;
        }

        .logo-pnp {
            width: 105px;
            height: auto;
            margin-bottom: 52px;
        }

        .cover-instansi {
            font-size: 14px;
            font-weight: bold;
            text-transform: uppercase;
            margin-bottom: 18px;
        }

        .cover-periode {
            font-size: 14px;
            font-weight: bold;
            text-transform: uppercase;
            margin-bottom: 20px;
        }

        .cover-disusun {
            font-size: 14px;
            font-weight: bold;
            text-transform: uppercase;
            margin-bottom: 18px;
        }

        .cover-name {
            font-size: 14px;
            font-weight: bold;
            text-transform: uppercase;
            margin-bottom: 17px;
        }

        .cover-nim {
            font-size: 14px;
            font-weight: bold;
            margin-bottom: 60px;
        }

        .cover-footer {
            font-size: 14px;
            font-weight: bold;
            text-transform: uppercase;
            line-height: 2.05;
        }

        /*
        |--------------------------------------------------------------------------
        | ISI LAPORAN
        |--------------------------------------------------------------------------
        */

        .judul-minggu {
            font-size: 15px;
            font-weight: bold;
            margin-bottom: 12px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            table-layout: fixed;
        }

        th, td {
            border: 1px solid #000;
            padding: 6px;
            vertical-align: top;
            word-wrap: break-word;
        }

        th {
            text-align: center;
            font-weight: bold;
            background-color: #f0f0f0;
            font-size: 12px;
        }

        td {
            font-size: 11.5px;
        }

        .col-tanggal {
            width: 13%;
        }

        .col-kegiatan {
            width: 18%;
        }

        .col-langkah {
            width: 29%;
        }

        .col-hasil {
            width: 24%;
        }

        .col-dokumentasi {
            width: 16%;
        }

        .tanggal {
            text-align: center;
            line-height: 1.45;
        }

        .text-preline {
            white-space: pre-line;
            line-height: 1.38;
        }

        .foto-box {
            text-align: center;
            margin-bottom: 6px;
        }

        .foto {
            width: 100%;
            max-height: 95px;
            object-fit: cover;
            margin-bottom: 4px;
        }

        .foto-keterangan {
            font-size: 10px;
            line-height: 1.2;
        }

        .no-photo {
            font-size: 11px;
            text-align: center;
            color: #555;
            margin-top: 20px;
        }

        .libur {
            font-style: italic;
        }
    </style>
</head>
<body>
    @php
        $internship = $weeklyReport->internship;
        $student = $internship->student;

        function formatTanggalIndonesia($tanggal) {
            $bulan = [
                1 => 'Januari',
                2 => 'Februari',
                3 => 'Maret',
                4 => 'April',
                5 => 'Mei',
                6 => 'Juni',
                7 => 'Juli',
                8 => 'Agustus',
                9 => 'September',
                10 => 'Oktober',
                11 => 'November',
                12 => 'Desember',
            ];

            $date = \Carbon\Carbon::parse($tanggal);

            return $date->format('j') . ' ' . $bulan[(int) $date->format('m')] . ' ' . $date->format('Y');
        }
    @endphp

    <div class="cover">
        <div class="cover-title">
            LAPORAN MINGGUAN PRAKTEK KERJA LAPANGAN
        </div>

        <img src="{{ public_path('images/logo-pnp.png') }}" class="logo-pnp">

        <div class="cover-instansi">
            {{ strtoupper($internship->nama_instansi) }}
        </div>

        <div class="cover-periode">
            PELAKSANAAN PKL
            ({{ strtoupper(formatTanggalIndonesia($internship->tanggal_mulai)) }} S/D {{ strtoupper(formatTanggalIndonesia($internship->tanggal_selesai)) }})
        </div>

        <div class="cover-disusun">
            DISUSUN OLEH :
        </div>

        <div class="cover-name">
            {{ strtoupper($student->nama) }}
        </div>

        <div class="cover-nim">
            {{ $student->nim }}
        </div>

        <div class="cover-footer">
            PROGRAM STUDI {{ strtoupper($student->program_studi) }} <br>
            JURUSAN {{ strtoupper($student->jurusan) }} <br>
            {{ strtoupper($student->kampus) }} <br>
            TAHUN {{ $student->tahun_ajaran }}
        </div>
    </div>

    <div class="judul-minggu">
        {{ $weeklyReport->minggu_ke }}. Minggu Ke-{{ $weeklyReport->minggu_ke }}
    </div>

    <table>
        <thead>
            <tr>
                <th class="col-tanggal">Hari,<br>Tanggal</th>
                <th class="col-kegiatan">Kegiatan</th>
                <th class="col-langkah">Langkah Kerja</th>
                <th class="col-hasil">Hasil</th>
                <th class="col-dokumentasi">Dokumentasi</th>
            </tr>
        </thead>

        <tbody>
            @foreach ($weeklyReport->dailyActivities as $activity)
                <tr>
                    <td class="tanggal">
                        <strong>{{ $activity->hari }},</strong><br>
                        {{ formatTanggalIndonesia($activity->tanggal) }}
                    </td>

                    <td class="{{ $activity->jenis_hari !== 'masuk' ? 'libur' : '' }}">
                        {{ $activity->kegiatan ?: '-' }}

                        @if ($activity->nama_libur)
                            <br><br>
                            <strong>{{ $activity->nama_libur }}</strong>
                        @endif
                    </td>

                    <td class="text-preline">
                        {{ $activity->langkah_kerja ?: '-' }}
                    </td>

                    <td class="text-preline">
                        {{ $activity->hasil ?: '-' }}
                    </td>

                    <td>
                        @if ($activity->photos && $activity->photos->count() > 0)
                            @foreach ($activity->photos->take(2) as $photo)
                                <div class="foto-box">
                                    @php
                                        $path = public_path('storage/' . $photo->foto);
                                    @endphp

                                    @if (file_exists($path))
                                        <img src="{{ $path }}" class="foto">
                                    @endif

                                    @if ($photo->keterangan)
                                        <div class="foto-keterangan">
                                            {{ $photo->keterangan }}
                                        </div>
                                    @endif
                                </div>
                            @endforeach
                        @else
                            <div class="no-photo">
                                Tidak ada dokumentasi
                            </div>
                        @endif
                    </td>
                </tr>
            @endforeach
        </tbody>
    </table>
</body>
</html>
