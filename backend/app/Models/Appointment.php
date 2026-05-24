<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Appointment extends Model
{
    use HasFactory;

    protected $fillable = [
    'animal_id', 'user_id', 'applicant_name', 'email', 'phone', 'date', 'time', 'status'
    ];

    protected $casts = [
        'date' => 'date',
        'time' => 'datetime:H:i',
    ];

    public function animal()
    {
        return $this->belongsTo(Animal::class);
    }
}
