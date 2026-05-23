<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class AnimalRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'species' => 'required|in:dog,cat',
            'gender' => 'required|in:male,female',
'birth_date' => 'required|date|before:today',
            'size' => 'required|in:small,medium,large',
            'sociability' => 'required|integer|min:1|max:5',
            'description' => 'required|string',
            'image_url' => 'nullable|url',
            'available' => 'boolean',
        ];
    }
}
