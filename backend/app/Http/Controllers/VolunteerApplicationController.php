<?php

namespace App\Http\Controllers;

use App\Models\VolunteerApplication;
use App\Http\Requests\VolunteerApplicationRequest;
use App\Http\Resources\VolunteerApplicationResource;
use Illuminate\Http\Request;

class VolunteerApplicationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $applications = VolunteerApplication::latest()->get();
        return VolunteerApplicationResource::collection($applications);
    }

    /**
     * Store a newly created resource in storage.
     */
public function store(VolunteerApplicationRequest $request)
    {
        $data = $request->validated();
        $data['user_id'] = auth()->id();
        $application = VolunteerApplication::create($data);
        return new VolunteerApplicationResource($application);
    }

    /**
     * Display the specified resource.
     */
    public function show(VolunteerApplication $volunteerApplication)
    {
        return new VolunteerApplicationResource($volunteerApplication);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(VolunteerApplicationRequest $request, VolunteerApplication $volunteerApplication)
    {
        $volunteerApplication->update($request->validated());
        return new VolunteerApplicationResource($volunteerApplication);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(VolunteerApplication $volunteerApplication)
    {
        $volunteerApplication->delete();
        return response()->json(null, 204);
    }
}
