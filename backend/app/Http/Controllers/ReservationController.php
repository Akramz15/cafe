<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class ReservationController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'customer_name' => 'required|string|max:255',
            'customer_email' => 'required|email',
            'customer_phone' => 'required|string',
            'reservation_date' => 'required|date|after:today',
            'reservation_time' => 'required|string',
            'party_size' => 'required|integer|min:1|max:12',
            'special_requests' => 'nullable|string'
        ]);

        // Generate reservation number
        $reservationNumber = 'RES-' . date('Ymd') . '-' . str_pad(rand(1, 9999), 4, '0', STR_PAD_LEFT);

        $reservation = [
            'reservation_number' => $reservationNumber,
            'customer_name' => $validated['customer_name'],
            'customer_email' => $validated['customer_email'],
            'customer_phone' => $validated['customer_phone'],
            'reservation_date' => $validated['reservation_date'],
            'reservation_time' => $validated['reservation_time'],
            'party_size' => $validated['party_size'],
            'special_requests' => $validated['special_requests'] ?? null,
            'status' => 'confirmed',
            'table_assigned' => rand(1, 20),
            'created_at' => now()->toISOString()
        ];

        return response()->json([
            'success' => true,
            'data' => $reservation,
            'message' => 'Reservation created successfully'
        ], 201);
    }

    public function index(): JsonResponse
    {
        $availableTimes = [
            '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
            '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
            '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
            '18:00', '18:30', '19:00', '19:30', '20:00', '20:30',
            '21:00'
        ];

        return response()->json([
            'success' => true,
            'data' => [
                'available_times' => $availableTimes,
                'max_party_size' => 12,
                'advance_booking_days' => 30
            ],
            'message' => 'Reservation info retrieved successfully'
        ]);
    }

    public function show($reservationNumber): JsonResponse
    {
        // Mock reservation data
        $reservation = [
            'reservation_number' => $reservationNumber,
            'customer_name' => 'Jane Smith',
            'customer_email' => 'jane@example.com',
            'customer_phone' => '+62812345679',
            'reservation_date' => '2025-07-25',
            'reservation_time' => '19:00',
            'party_size' => 4,
            'special_requests' => 'Window seat if available',
            'status' => 'confirmed',
            'table_assigned' => 8,
            'created_at' => now()->subHours(2)->toISOString()
        ];

        return response()->json([
            'success' => true,
            'data' => $reservation,
            'message' => 'Reservation retrieved successfully'
        ]);
    }
}
