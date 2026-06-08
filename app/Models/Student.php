<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Student extends Model
{
    protected $fillable = [
        'nama',
        'nim',
        'program_studi',
        'jurusan',
        'kampus',
        'tahun_ajaran',
    ];

    public function internships()
    {
        return $this->hasMany(Internship::class);
    }
}
