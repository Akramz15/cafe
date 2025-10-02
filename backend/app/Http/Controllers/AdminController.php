<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use App\Models\User;
use App\Models\Menu;
use App\Models\Order;
use App\Models\Reservation;

class AdminController extends Controller
{
    /**
     * Admin login
     */
    public function login(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email',
            'password' => 'required|string|min:6',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $credentials = $request->only('email', 'password');

        if (!Auth::attempt($credentials)) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid credentials'
            ], 401);
        }

        $user = Auth::user();
        $token = $user->createToken('admin-token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Login successful',
            'data' => [
                'user' => $user,
                'token' => $token
            ]
        ]);
    }

    /**
     * Admin logout
     */
    public function logout(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'success' => true,
            'message' => 'Logout successful'
        ]);
    }

    /**
     * Get authenticated user
     */
    public function user(Request $request): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $request->user()
        ]);
    }

    /**
     * Get dashboard statistics
     */
    public function getDashboardStats(): JsonResponse
    {
        try {
            $stats = [
                'total_menu_items' => Menu::count(),
                'total_orders' => Order::count(),
                'total_reservations' => Reservation::count(),
                'pending_orders' => Order::where('status', 'pending')->count(),
                'pending_reservations' => Reservation::where('status', 'pending')->count(),
                'today_orders' => Order::whereDate('created_at', today())->count(),
                'today_reservations' => Reservation::whereDate('created_at', today())->count(),
                'total_revenue' => Order::where('status', 'completed')->sum('total_amount'),
                'popular_items' => Menu::withCount('orders')
                    ->orderBy('orders_count', 'desc')
                    ->take(5)
                    ->get(),
                'recent_orders' => Order::with('items.menu')
                    ->orderBy('created_at', 'desc')
                    ->take(10)
                    ->get(),
                'recent_reservations' => Reservation::orderBy('created_at', 'desc')
                    ->take(10)
                    ->get()
            ];

            return response()->json([
                'success' => true,
                'data' => $stats
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch dashboard stats',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
