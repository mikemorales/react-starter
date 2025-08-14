<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use App\Traits\HasSearchAndPagination;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\Rule;

class AppointmentController extends Controller
{
    use HasSearchAndPagination;

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Appointment::query();

        // Ordenar por hora y fecha de creación
        $query->orderBy('hour')
            ->orderBy('created_at', 'desc');

        // Campos en los que se puede buscar
        $searchColumns = [
            'patient',
            'chemical_conductor',
            'notes',
            'address',
            'transfer',
            'transfer_duration'
        ];

        // Usar el trait para búsqueda y paginación
        $result = $this->searchAndPaginate($query, $request, $searchColumns);

        return response()->json($result);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'route_type_id' => 'required|integer|min:1|max:9',
            'agenda' => 'nullable|string|max:255',
            'chemical_conductor' => 'nullable|string|max:255',
            'hour' => 'required|string',
            'patient' => 'required|string|max:255',
            'transfer' => 'nullable|string|max:255',
            'notes' => 'nullable|string|max:1000',
            'address' => 'nullable|string|max:500',
            'transfer_duration' => 'required|integer|max:500',
        ]);

        // Establecer valor por defecto para agenda si está vacío
        if (empty($validated['agenda'])) {
            $validated['agenda'] = 'automático autenticado';
        }

        $appointment = Appointment::create($validated);

        return response()->json([
            'status' => 'saved',
            'message' => 'Cita creada exitosamente',
            'data' => [
                'appointment' => $appointment
            ]
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Appointment $appointment): JsonResponse
    {
        return response()->json([
            'status' => 'success',
            'data' => [
                'appointment' => $appointment
            ]
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Appointment $appointment): JsonResponse
    {
        $validated = $request->validate([
            'route_type_id' => 'required|integer|min:1|max:9',
            'agenda' => 'nullable|string|max:255',
            'chemical_conductor' => 'nullable|string|max:255',
            'hour' => 'required|string',
            'patient' => 'required|string|max:255',
            'transfer' => 'nullable|string|max:255',
            'notes' => 'nullable|string|max:1000',
            'address' => 'nullable|string|max:500',
            'transfer_duration' => 'required|integer|max:500',
        ]);

        // Establecer valor por defecto para agenda si está vacío
        if (empty($validated['agenda'])) {
            $validated['agenda'] = 'automático autenticado';
        }

        $appointment->update($validated);

        return response()->json([
            'status' => 'updated',
            'message' => 'Cita actualizada exitosamente',
            'data' => [
                'appointment' => $appointment->fresh()
            ]
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Appointment $appointment): JsonResponse
    {
        $appointment->delete();

        return response()->json([
            'status' => 'deleted',
            'message' => 'Cita eliminada exitosamente'
        ]);
    }
}