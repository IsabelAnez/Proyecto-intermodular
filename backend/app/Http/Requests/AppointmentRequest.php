<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class AppointmentRequest extends FormRequest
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
        $rules = [
            'animal_id' => 'required|exists:animals,id',
            'applicant_name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'required|string|max:20',
            'date' => 'required|date',
            'time' => [
                'required',
                'date_format:H:i',
                Rule::unique('appointments')->where(function ($query) {
                    return $query->where('animal_id', $this->animal_id)
                                 ->where('date', $this->date);
                })
            ],
        ];

        // Status is usually updated by admin (PATCH), so we allow it but it's optional
        if ($this->isMethod('patch') || $this->isMethod('put')) {
            $rules['status'] = 'sometimes|required|in:pending,confirmed,cancelled';
        }

        return $rules;
    }
}
