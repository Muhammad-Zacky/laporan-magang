<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Internship extends Model
{
    protected $fillable = [
        'student_id',
        'nama_instansi',
        'lokasi_instansi',
        'tanggal_mulai',
        'tanggal_selesai',
        'pembimbing_lapangan',
        'dosen_pembimbing',
        'judul_laporan',
    ];

    public function student()
    {
        return $this->belongsTo(Student::class);
    }

    public function weeklyReports()
    {
        return $this->hasMany(WeeklyReport::class);
    }
}
