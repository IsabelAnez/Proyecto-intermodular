<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\AnimalController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\AppointmentController;
use App\Http\Controllers\AdoptionRequestController;
use App\Http\Controllers\VolunteerApplicationController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Authentication
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);

// Public animal routes
Route::get('/animals', [AnimalController::class, 'index']);
Route::get('/animals/{animal}', [AnimalController::class, 'show']);
Route::get('/animals/{animal}/booked-slots', [AppointmentController::class, 'bookedSlots']);

// Public event routes
Route::get('/events', [EventController::class, 'index']);
Route::get('/events/{event}', [EventController::class, 'show']);

// Public volunteer application route
Route::post('/volunteer-applications', [VolunteerApplicationController::class, 'store']);

// Authenticated routes
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    // Client/Authenticated routes
    Route::post('/appointments', [AppointmentController::class, 'store']);
    Route::post('/adoption-requests', [AdoptionRequestController::class, 'store']);

    // Admin routes
    Route::middleware('role:admin')->group(function () {
        Route::post('/animals', [AnimalController::class, 'store']);
        Route::put('/animals/{animal}', [AnimalController::class, 'update']);
        Route::delete('/animals/{animal}', [AnimalController::class, 'destroy']);
        
        Route::post('/events', [EventController::class, 'store']);
        Route::put('/events/{event}', [EventController::class, 'update']);
        Route::delete('/events/{event}', [EventController::class, 'destroy']);
        
        Route::get('/appointments', [AppointmentController::class, 'index']);
        Route::get('/appointments/{appointment}', [AppointmentController::class, 'show']);
        Route::patch('/appointments/{appointment}', [AppointmentController::class, 'update']);
        Route::patch('/appointments/{appointment}/status', [AppointmentController::class, 'updateStatus']);
        Route::delete('/appointments/{appointment}', [AppointmentController::class, 'destroy']);
        
        Route::get('/adoption-requests', [AdoptionRequestController::class, 'index']);
        Route::get('/adoption-requests/{adoptionRequest}', [AdoptionRequestController::class, 'show']);
        Route::patch('/adoption-requests/{adoptionRequest}', [AdoptionRequestController::class, 'update']);
        Route::delete('/adoption-requests/{adoptionRequest}', [AdoptionRequestController::class, 'destroy']);
        
        Route::get('/volunteer-applications', [VolunteerApplicationController::class, 'index']);
        Route::get('/volunteer-applications/{volunteerApplication}', [VolunteerApplicationController::class, 'show']);
        Route::delete('/volunteer-applications/{volunteerApplication}', [VolunteerApplicationController::class, 'destroy']);
    });
});
