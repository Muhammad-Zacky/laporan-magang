<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WeeklyReport extends Model
{
    protected $fillable = [
        'internship_id',
        'minggu_ke',
        'tanggal_mulai_minggu',
        'tanggal_selesai_minggu',
        'status',
    ];

    public function internship()
    {
        return $this->belongsTo(Internship::class);
    }

    public function dailyActivities()
    {
        return $this->hasMany(DailyActivity::class);
    }
}
