<?php

namespace App\Http\Controllers;

use App\Http\Requests\AnimalRequest;
use App\Http\Resources\AnimalResource;
use App\Models\Animal;
use Illuminate\Http\Request;

class AnimalController extends Controller
{
    public function index(Request $request)
    {
        $query = Animal::query();

        if ($request->has('species')) {
            $query->where('species', $request->species);
        }

        if ($request->has('size')) {
            $query->where('size', $request->size);
        }
        
        return AnimalResource::collection($query->get());
    }

    public function show(Animal $animal)
    {
        return new AnimalResource($animal);
    }

    public function store(AnimalRequest $request)
    {
        $animal = Animal::create($request->validated());

        return new AnimalResource($animal);
    }

    public function update(AnimalRequest $request, Animal $animal)
    {
        $animal->update($request->validated());

        return new AnimalResource($animal);
    }

    public function destroy(Animal $animal)
    {
        $animal->delete();

        return response()->json(['message' => 'Animal deleted successfully']);
    }
}
