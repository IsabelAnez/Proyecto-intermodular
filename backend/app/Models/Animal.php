<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Animal extends Model
{
    use HasFactory;

    protected $fillable = [
    'name', 'species', 'gender', 'birth_date', 'size', 'sociability', 'description', 'image_url', 'available'
    ];

    protected $casts = [
        'available' => 'boolean',
        'sociability' => 'integer',
        'birth_date' => 'date',
    ];

    public function appointments() {
        return $this->hasMany(Appointment::class);
    }

    public function adoptionRequests() {
        return $this->hasMany(AdoptionRequest::class);
    }
}
