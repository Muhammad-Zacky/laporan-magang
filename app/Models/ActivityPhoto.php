<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ActivityPhoto extends Model
{
    protected $fillable = [
        'daily_activity_id',
        'foto',
        'keterangan',
    ];

    public function dailyActivity()
    {
        return $this->belongsTo(DailyActivity::class);
    }
}
