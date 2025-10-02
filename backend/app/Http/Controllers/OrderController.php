<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class OrderController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'customer_name' => 'required|string|max:255',
            'customer_email' => 'required|email',
            'customer_phone' => 'required|string',
            'items' => 'required|array',
            'items.*.id' => 'required|integer',
            'items.*.quantity' => 'required|integer|min:1',
            'total_amount' => 'required|numeric|min:0',
            'order_type' => 'required|in:dine_in,takeaway,delivery',
            'table_number' => 'nullable|integer',
            'delivery_address' => 'nullable|string'
        ]);

        // Generate order number
        $orderNumber = 'ORD-' . date('Ymd') . '-' . str_pad(rand(1, 9999), 4, '0', STR_PAD_LEFT);

        $order = [
            'order_number' => $orderNumber,
            'customer_name' => $validated['customer_name'],
            'customer_email' => $validated['customer_email'],
            'customer_phone' => $validated['customer_phone'],
            'items' => $validated['items'],
            'total_amount' => $validated['total_amount'],
            'order_type' => $validated['order_type'],
            'table_number' => $validated['table_number'] ?? null,
            'delivery_address' => $validated['delivery_address'] ?? null,
            'status' => 'pending',
            'created_at' => now()->toISOString(),
            'estimated_completion' => now()->addMinutes(20)->toISOString()
        ];

        return response()->json([
            'success' => true,
            'data' => $order,
            'message' => 'Order placed successfully'
        ], 201);
    }

    public function show($orderNumber): JsonResponse
    {
        // Mock order data
        $order = [
            'order_number' => $orderNumber,
            'customer_name' => 'John Doe',
            'customer_email' => 'john@example.com',
            'customer_phone' => '+62812345678',
            'status' => 'preparing',
            'order_type' => 'dine_in',
            'table_number' => 5,
            'items' => [
                [
                    'id' => 1,
                    'name' => 'Espresso',
                    'quantity' => 2,
                    'price' => 25000
                ],
                [
                    'id' => 7,
                    'name' => 'Croissant',
                    'quantity' => 1,
                    'price' => 25000
                ]
            ],
            'total_amount' => 75000,
            'created_at' => now()->subMinutes(10)->toISOString(),
            'estimated_completion' => now()->addMinutes(10)->toISOString()
        ];

        return response()->json([
            'success' => true,
            'data' => $order,
            'message' => 'Order retrieved successfully'
        ]);
    }
}
