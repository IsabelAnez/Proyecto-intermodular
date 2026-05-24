<?php

namespace App\Http\Controllers;

use App\Models\AdoptionRequest;
use App\Http\Requests\AdoptionRequestRequest;
use App\Http\Resources\AdoptionRequestResource;
use Illuminate\Http\Request;

class AdoptionRequestController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $requests = AdoptionRequest::with('animal')->latest()->get();
        return AdoptionRequestResource::collection($requests);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(AdoptionRequestRequest $request)
    {
        $data = $request->validated();
        $data['user_id'] = auth()->id();
        $adoptionRequest = AdoptionRequest::create($data);
        $adoptionRequest->load('animal');
        return new AdoptionRequestResource($adoptionRequest);
    }

    /**
     * Display the specified resource.
     */
    public function show(AdoptionRequest $adoptionRequest)
    {
        $adoptionRequest->load('animal');
        return new AdoptionRequestResource($adoptionRequest);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(AdoptionRequestRequest $request, AdoptionRequest $adoptionRequest)
    {
        $adoptionRequest->update($request->validated());
        $adoptionRequest->load('animal');
        return new AdoptionRequestResource($adoptionRequest);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(AdoptionRequest $adoptionRequest)
    {
        $adoptionRequest->delete();
        return response()->json(null, 204);
    }
}
