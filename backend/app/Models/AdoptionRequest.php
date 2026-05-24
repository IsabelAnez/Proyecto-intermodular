<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AdoptionRequest extends Model
{
    use HasFactory;

    protected $fillable = [
        'animal_id', 'user_id', 'full_name', 'email', 'phone', 'property_type',
        'garden_access', 'other_pets', 'household_members', 'additional_info', 'status'
    ];

    protected $casts = [
        'garden_access' => 'boolean',
        'other_pets' => 'boolean',
    ];

    public function animal()
    {
        return $this->belongsTo(Animal::class);
    }
}
