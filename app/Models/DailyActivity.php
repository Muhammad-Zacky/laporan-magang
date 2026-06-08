<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DailyActivity extends Model
{
    protected $fillable = [
        'weekly_report_id',
        'tanggal',
        'hari',
        'jenis_hari',
        'nama_libur',
        'kegiatan',
        'langkah_kerja',
        'hasil',
    ];

    public function weeklyReport()
    {
        return $this->belongsTo(WeeklyReport::class);
    }

    public function photos()
    {
        return $this->hasMany(ActivityPhoto::class);
    }
}
