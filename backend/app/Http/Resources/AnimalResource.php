<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class AnimalResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'species' => $this->species,
            'gender' => $this->gender,
'birth_date' => $this->birth_date?->format('Y-m-d'),
            'size' => $this->size,
            'sociability' => $this->sociability,
            'description' => $this->description,
            'image_url' => $this->image_url,
            'available' => $this->available,
            'created_at' => $this->created_at,
        ];
    }
}
