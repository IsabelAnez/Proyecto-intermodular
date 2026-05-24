<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use App\Http\Requests\AppointmentRequest;
use App\Http\Requests\UpdateAppointmentStatusRequest;
use App\Http\Resources\AppointmentResource;
use Illuminate\Http\Request;

class AppointmentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $appointments = Appointment::with('animal')->orderBy('date', 'asc')->orderBy('time', 'asc')->get();
        return AppointmentResource::collection($appointments);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(AppointmentRequest $request)
    {
        $data = $request->validated();
        $data['user_id'] = auth()->id();
        $appointment = Appointment::create($data);
        $appointment->load('animal');
        return new AppointmentResource($appointment);
    }

    /**
     * Display the specified resource.
     */
    public function show(Appointment $appointment)
    {
        $appointment->load('animal');
        return new AppointmentResource($appointment);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(AppointmentRequest $request, Appointment $appointment)
    {
        $appointment->update($request->validated());
        $appointment->load('animal');
        return new AppointmentResource($appointment);
    }

    /**
     * Update the status of the specified resource in storage.
     */
    public function updateStatus(UpdateAppointmentStatusRequest $request, Appointment $appointment)
    {
        $appointment->update(['status' => $request->status]);
        $appointment->load('animal');
        return new AppointmentResource($appointment);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Appointment $appointment)
    {
        $appointment->delete();
        return response()->json(null, 204);
    }

    /**
     * Get booked slots for a specific animal and date.
     */
    public function bookedSlots(Request $request, $animalId)
    {
        $request->validate([
            'date' => 'required|date'
        ]);

        $booked = Appointment::where('animal_id', $animalId)
                             ->where('date', $request->date)
                             ->whereNotIn('status', ['cancelled'])
                             ->pluck('time');

        // Extract just the H:i part since database might store H:i:s
        $bookedFormatted = $booked->map(function ($time) {
            return substr($time, 0, 5);
        });

        return response()->json(['booked' => $bookedFormatted]);
    }
}
