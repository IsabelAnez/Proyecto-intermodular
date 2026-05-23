<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class AdoptionRequestResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'animal_id' => $this->animal_id,
            'full_name' => $this->full_name,
            'email' => $this->email,
            'phone' => $this->phone,
            'property_type' => $this->property_type,
            'garden_access' => (bool) $this->garden_access,
            'other_pets' => (bool) $this->other_pets,
            'household_members' => $this->household_members,
            'additional_info' => $this->additional_info,
            'status' => $this->status,
            'animal' => new AnimalResource($this->whenLoaded('animal')),
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
