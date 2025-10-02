<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MenuController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\ReservationController;
use App\Http\Controllers\AdminController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// Enable CORS for all API routes
Route::middleware(['cors'])->group(function () {
    
    // Public API Routes
    Route::prefix('v1')->group(function () {
        // Menu Routes
        Route::prefix('menu')->group(function () {
            Route::get('/', [MenuController::class, 'index']);
            Route::get('/{id}', [MenuController::class, 'show']);
            Route::get('/category/{category}', [MenuController::class, 'getByCategory']);
        });

        // Order Routes
        Route::prefix('orders')->group(function () {
            Route::post('/', [OrderController::class, 'store']);
            Route::get('/{orderNumber}', [OrderController::class, 'show']);
        });

        // Reservation Routes
        Route::prefix('reservations')->group(function () {
            Route::get('/', [ReservationController::class, 'index']);
            Route::post('/', [ReservationController::class, 'store']);
            Route::get('/{reservationNumber}', [ReservationController::class, 'show']);
        });
    });

    // Admin API Routes
    Route::prefix('admin')->middleware('auth:sanctum')->group(function () {
        // Menu management
        Route::resource('menu', MenuController::class)->except(['create', 'edit']);
        Route::post('menu/{id}/image', [MenuController::class, 'uploadImage']);
        
        // Order management
        Route::get('orders', [OrderController::class, 'adminIndex']);
        Route::patch('orders/{id}/status', [OrderController::class, 'updateStatus']);
        Route::delete('orders/{id}', [OrderController::class, 'destroy']);
        
        // Reservation management
        Route::get('reservations', [ReservationController::class, 'adminIndex']);
        Route::patch('reservations/{id}/status', [ReservationController::class, 'updateStatus']);
        Route::delete('reservations/{id}', [ReservationController::class, 'destroy']);
        
        // Dashboard stats
        Route::get('dashboard/stats', [AdminController::class, 'getDashboardStats']);
    });

    // Auth routes
    Route::prefix('auth')->group(function () {
        Route::post('login', [AdminController::class, 'login']);
        Route::post('logout', [AdminController::class, 'logout'])->middleware('auth:sanctum');
        Route::get('user', [AdminController::class, 'user'])->middleware('auth:sanctum');
    });

    // Health Check
    Route::get('/health', function () {
        return response()->json([
            'status' => 'healthy',
            'service' => 'Cafe API',
            'timestamp' => now()->toISOString()
        ]);
    });

});

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});
