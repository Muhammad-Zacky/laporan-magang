<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\WeeklyReportController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Route utama aplikasi generator laporan magang.
| Halaman awal diarahkan langsung ke daftar laporan mingguan.
|
*/

Route::get('/', function () {
    return redirect()->route('weekly-reports.index');
});

/*
|--------------------------------------------------------------------------
| Route Laporan Magang
|--------------------------------------------------------------------------
|
| Route ini digunakan untuk:
| - melihat daftar laporan mingguan
| - generate minggu otomatis
| - edit laporan mingguan
| - simpan kegiatan harian
| - preview PDF
| - download PDF
|
*/

Route::get('/weekly-reports', [WeeklyReportController::class, 'index'])
    ->name('weekly-reports.index');

Route::post('/weekly-reports/generate', [WeeklyReportController::class, 'generate'])
    ->name('weekly-reports.generate');

Route::get('/weekly-reports/{weeklyReport}/edit', [WeeklyReportController::class, 'edit'])
    ->name('weekly-reports.edit');

Route::put('/weekly-reports/{weeklyReport}', [WeeklyReportController::class, 'update'])
    ->name('weekly-reports.update');

Route::get('/weekly-reports/{weeklyReport}/preview', [WeeklyReportController::class, 'preview'])
    ->name('weekly-reports.preview');

Route::get('/weekly-reports/{weeklyReport}/download-pdf', [WeeklyReportController::class, 'downloadPdf'])
    ->name('weekly-reports.download-pdf');

/*
|--------------------------------------------------------------------------
| Route Dokumentasi Foto
|--------------------------------------------------------------------------
|
| Route ini digunakan untuk upload dan hapus foto dokumentasi kegiatan harian.
|
*/

Route::post('/daily-activities/{dailyActivity}/upload-photo', [WeeklyReportController::class, 'uploadPhoto'])
    ->name('daily-activities.upload-photo');

Route::delete('/activity-photos/{activityPhoto}', [WeeklyReportController::class, 'deletePhoto'])
    ->name('activity-photos.delete');

/*
|--------------------------------------------------------------------------
| Route Dashboard Breeze
|--------------------------------------------------------------------------
|
| Route bawaan Breeze tetap disimpan.
| Kalau user login, dashboard diarahkan ke halaman laporan mingguan.
|
*/

Route::get('/dashboard', function () {
    return redirect()->route('weekly-reports.index');
})->middleware(['auth', 'verified'])->name('dashboard');

/*
|--------------------------------------------------------------------------
| Route Profile Breeze
|--------------------------------------------------------------------------
|
| Route bawaan Laravel Breeze untuk edit profile.
|
*/

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])
        ->name('profile.edit');

    Route::patch('/profile', [ProfileController::class, 'update'])
        ->name('profile.update');

    Route::delete('/profile', [ProfileController::class, 'destroy'])
        ->name('profile.destroy');
});

require __DIR__ . '/auth.php';
