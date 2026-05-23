<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class EventRequest extends FormRequest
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
        return [
            'title' => [
                'required',
                'string',
                'max:255',
                Rule::unique('events')->where(function ($query) {
                    return $query->where('date', $this->date);
                })->ignore($this->route('event'))
            ],
            'description' => 'required|string',
            'date' => 'required|date',
            'location' => 'required|string|max:255',
            'image_url' => 'nullable|url',
        ];
    }

    public function messages(): array
    {
        return [
            'title.unique' => 'An event with this name already exists on this date.'
        ];
    }
}
