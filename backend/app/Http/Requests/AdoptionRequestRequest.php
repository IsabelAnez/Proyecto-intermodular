<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class AdoptionRequestRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        if ($this->isMethod('patch')) {
            return [
                'status' => 'required|in:pending,approved,rejected',
            ];
        }

        return [
            'animal_id'         => 'required|exists:animals,id',
            'full_name'         => 'required|string|max:255',
            'email'             => 'required|email|max:255',
            'phone'             => 'required|string|max:20',
            'property_type'     => 'required|in:apartment,house,farm',
            'garden_access'     => 'required|boolean',
            'other_pets'        => 'required|boolean',
            'household_members' => 'required|string|max:500',
            'additional_info'   => 'nullable|string',
        ];
    }
}
