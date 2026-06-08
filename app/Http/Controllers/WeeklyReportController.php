<?php

namespace App\Http\Controllers;

use App\Models\ActivityPhoto;
use App\Models\DailyActivity;
use App\Models\Holiday;
use App\Models\Internship;
use App\Models\WeeklyReport;
use Barryvdh\DomPDF\Facade\Pdf;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class WeeklyReportController extends Controller
{
    public function index()
    {
        $internship = Internship::with('student')->first();

        if (!$internship) {
            return Inertia::render('WeeklyReport/Index', [
                'internship' => null,
                'weeklyReports' => [],
                'message' => 'Data magang belum tersedia. Jalankan seeder terlebih dahulu.',
            ]);
        }

        $weeklyReports = WeeklyReport::where('internship_id', $internship->id)
            ->orderBy('minggu_ke')
            ->get();

        return Inertia::render('WeeklyReport/Index', [
            'internship' => $internship,
            'weeklyReports' => $weeklyReports,
            'message' => null,
        ]);
    }

    public function generate()
    {
        $internship = Internship::first();

        if (!$internship) {
            return back()->with('error', 'Data magang belum tersedia.');
        }

        WeeklyReport::where('internship_id', $internship->id)->delete();

        $tanggalMulai = Carbon::parse($internship->tanggal_mulai);
        $tanggalSelesai = Carbon::parse($internship->tanggal_selesai);

        $mingguKe = 1;
        $awalMinggu = $tanggalMulai->copy();

        while ($awalMinggu->lte($tanggalSelesai)) {
            $akhirMinggu = $awalMinggu->copy()->endOfWeek(Carbon::FRIDAY);

            if ($akhirMinggu->gt($tanggalSelesai)) {
                $akhirMinggu = $tanggalSelesai->copy();
            }

            $weeklyReport = WeeklyReport::create([
                'internship_id' => $internship->id,
                'minggu_ke' => $mingguKe,
                'tanggal_mulai_minggu' => $awalMinggu->toDateString(),
                'tanggal_selesai_minggu' => $akhirMinggu->toDateString(),
                'status' => 'draft',
            ]);

            $tanggalHarian = $awalMinggu->copy();

            while ($tanggalHarian->lte($akhirMinggu)) {
                if ($tanggalHarian->isWeekday()) {
                    $holiday = Holiday::whereDate('tanggal', $tanggalHarian->toDateString())->first();

                    $jenisHari = 'masuk';
                    $namaLibur = null;
                    $kegiatan = null;
                    $langkahKerja = null;
                    $hasil = null;

                    if ($holiday) {
                        $jenisHari = $holiday->jenis;
                        $namaLibur = $holiday->nama_libur;

                        if ($holiday->jenis === 'cuti_bersama') {
                            $kegiatan = 'Cuti Bersama';
                        } elseif ($holiday->jenis === 'libur_instansi') {
                            $kegiatan = 'Libur Instansi';
                        } else {
                            $kegiatan = 'Libur Nasional';
                        }

                        $langkahKerja = "1. Mengikuti jadwal kalender libur nasional/cuti bersama/instansi.\n2. Tidak ada kegiatan operasional terkait pelaksanaan magang pada hari ini.";

                        $hasil = "1. Penyesuaian jadwal kerja sesuai dengan ketentuan kalender operasional instansi.";
                    }

                    DailyActivity::create([
                        'weekly_report_id' => $weeklyReport->id,
                        'tanggal' => $tanggalHarian->toDateString(),
                        'hari' => $this->namaHariIndonesia($tanggalHarian),
                        'jenis_hari' => $jenisHari,
                        'nama_libur' => $namaLibur,
                        'kegiatan' => $kegiatan,
                        'langkah_kerja' => $langkahKerja,
                        'hasil' => $hasil,
                    ]);
                }

                $tanggalHarian->addDay();
            }

            $mingguKe++;
            $awalMinggu = $awalMinggu->copy()->next(Carbon::MONDAY);
        }

        return redirect()
            ->route('weekly-reports.index')
            ->with('success', 'Laporan mingguan berhasil dibuat otomatis.');
    }

    public function edit(WeeklyReport $weeklyReport)
    {
        $weeklyReport->load([
            'internship.student',
            'dailyActivities' => function ($query) {
                $query->orderBy('tanggal');
            },
            'dailyActivities.photos',
        ]);

        return Inertia::render('WeeklyReport/Edit', [
            'weeklyReport' => $weeklyReport,
        ]);
    }

    public function update(Request $request, WeeklyReport $weeklyReport)
    {
        $request->validate([
            'activities' => ['required', 'array'],
            'activities.*.id' => ['required', 'exists:daily_activities,id'],
            'activities.*.jenis_hari' => ['required', 'in:masuk,libur_nasional,cuti_bersama,libur_instansi,izin,sakit'],
            'activities.*.kegiatan' => ['nullable', 'string'],
            'activities.*.langkah_kerja' => ['nullable', 'string'],
            'activities.*.hasil' => ['nullable', 'string'],
        ]);

        foreach ($request->activities as $activityData) {
            $activity = DailyActivity::where('weekly_report_id', $weeklyReport->id)
                ->where('id', $activityData['id'])
                ->first();

            if ($activity) {
                $activity->update([
                    'jenis_hari' => $activityData['jenis_hari'],
                    'kegiatan' => $activityData['kegiatan'] ?? null,
                    'langkah_kerja' => $activityData['langkah_kerja'] ?? null,
                    'hasil' => $activityData['hasil'] ?? null,
                ]);
            }
        }

        $weeklyReport->update([
            'status' => 'selesai',
        ]);

        return redirect()
            ->route('weekly-reports.edit', $weeklyReport->id)
            ->with('success', 'Laporan mingguan berhasil disimpan.');
    }

    public function preview(WeeklyReport $weeklyReport)
    {
        $weeklyReport->load([
            'internship.student',
            'dailyActivities' => function ($query) {
                $query->orderBy('tanggal');
            },
            'dailyActivities.photos',
        ]);

        $pdf = Pdf::loadView('pdf.weekly-report', [
            'weeklyReport' => $weeklyReport,
        ])->setPaper('a4', 'landscape');

        return $pdf->stream('Preview_Laporan_Minggu_Ke_' . $weeklyReport->minggu_ke . '.pdf');
    }

    public function downloadPdf(WeeklyReport $weeklyReport)
    {
        $weeklyReport->load([
            'internship.student',
            'dailyActivities' => function ($query) {
                $query->orderBy('tanggal');
            },
            'dailyActivities.photos',
        ]);

        $namaMahasiswa = $weeklyReport->internship->student->nama ?? 'Mahasiswa';

        $namaFile = 'Laporan_Minggu_Ke_' . $weeklyReport->minggu_ke . '_' . str_replace(' ', '_', $namaMahasiswa) . '.pdf';

        $pdf = Pdf::loadView('pdf.weekly-report', [
            'weeklyReport' => $weeklyReport,
        ])->setPaper('a4', 'landscape');

        return $pdf->download($namaFile);
    }

    public function uploadPhoto(Request $request, DailyActivity $dailyActivity)
    {
        $request->validate([
            'foto' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'keterangan' => ['nullable', 'string', 'max:255'],
        ]);

        $path = $request->file('foto')->store('dokumentasi', 'public');

        ActivityPhoto::create([
            'daily_activity_id' => $dailyActivity->id,
            'foto' => $path,
            'keterangan' => $request->keterangan,
        ]);

        return back()->with('success', 'Foto dokumentasi berhasil diupload.');
    }

    public function deletePhoto(ActivityPhoto $activityPhoto)
    {
        if ($activityPhoto->foto && Storage::disk('public')->exists($activityPhoto->foto)) {
            Storage::disk('public')->delete($activityPhoto->foto);
        }

        $activityPhoto->delete();

        return back()->with('success', 'Foto dokumentasi berhasil dihapus.');
    }

    private function namaHariIndonesia($tanggal)
    {
        $hari = [
            'Monday' => 'Senin',
            'Tuesday' => 'Selasa',
            'Wednesday' => 'Rabu',
            'Thursday' => 'Kamis',
            'Friday' => 'Jumat',
            'Saturday' => 'Sabtu',
            'Sunday' => 'Minggu',
        ];

        return $hari[$tanggal->format('l')];
    }
}
