<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class MenuController extends Controller
{
    public function index(): JsonResponse
    {
        $menu = [
            'beverages' => [
                [
                    'id' => 1,
                    'name' => 'Espresso',
                    'description' => 'Rich, bold espresso with a perfect crema',
                    'price' => 25000,
                    'category' => 'coffee',
                    'image' => '/images/espresso.jpg',
                    'popular' => true
                ],
                [
                    'id' => 2,
                    'name' => 'Cappuccino',
                    'description' => 'Creamy cappuccino with steamed milk foam',
                    'price' => 35000,
                    'category' => 'coffee',
                    'image' => '/images/cappuccino.jpg',
                    'popular' => true
                ],
                [
                    'id' => 3,
                    'name' => 'Latte',
                    'description' => 'Smooth latte with silky milk and coffee art',
                    'price' => 38000,
                    'category' => 'coffee',
                    'image' => '/images/latte.jpg',
                    'popular' => false
                ],
                [
                    'id' => 4,
                    'name' => 'Mocha',
                    'description' => 'Chocolate coffee blend with whipped cream',
                    'price' => 42000,
                    'category' => 'coffee',
                    'image' => '/images/mocha.jpg',
                    'popular' => true
                ],
                [
                    'id' => 5,
                    'name' => 'Green Tea Latte',
                    'description' => 'Matcha latte with steamed milk',
                    'price' => 40000,
                    'category' => 'tea',
                    'image' => '/images/green-tea-latte.jpg',
                    'popular' => false
                ],
                [
                    'id' => 6,
                    'name' => 'Iced Americano',
                    'description' => 'Refreshing iced coffee with bold flavor',
                    'price' => 30000,
                    'category' => 'coffee',
                    'image' => '/images/iced-americano.jpg',
                    'popular' => true
                ]
            ],
            'food' => [
                [
                    'id' => 7,
                    'name' => 'Croissant',
                    'description' => 'Buttery, flaky pastry perfect with coffee',
                    'price' => 25000,
                    'category' => 'pastry',
                    'image' => '/images/croissant.jpg',
                    'popular' => true
                ],
                [
                    'id' => 8,
                    'name' => 'Avocado Toast',
                    'description' => 'Fresh avocado on sourdough bread',
                    'price' => 45000,
                    'category' => 'breakfast',
                    'image' => '/images/avocado-toast.jpg',
                    'popular' => true
                ],
                [
                    'id' => 9,
                    'name' => 'Pancakes',
                    'description' => 'Fluffy pancakes with maple syrup',
                    'price' => 55000,
                    'category' => 'breakfast',
                    'image' => '/images/pancakes.jpg',
                    'popular' => false
                ],
                [
                    'id' => 10,
                    'name' => 'Caesar Salad',
                    'description' => 'Fresh romaine lettuce with parmesan',
                    'price' => 48000,
                    'category' => 'salad',
                    'image' => '/images/caesar-salad.jpg',
                    'popular' => false
                ],
                [
                    'id' => 11,
                    'name' => 'Grilled Sandwich',
                    'description' => 'Toasted sandwich with premium ingredients',
                    'price' => 52000,
                    'category' => 'sandwich',
                    'image' => '/images/grilled-sandwich.jpg',
                    'popular' => true
                ]
            ],
            'desserts' => [
                [
                    'id' => 12,
                    'name' => 'Tiramisu',
                    'description' => 'Classic Italian dessert with coffee',
                    'price' => 35000,
                    'category' => 'dessert',
                    'image' => '/images/tiramisu.jpg',
                    'popular' => true
                ],
                [
                    'id' => 13,
                    'name' => 'Cheesecake',
                    'description' => 'Creamy New York style cheesecake',
                    'price' => 32000,
                    'category' => 'dessert',
                    'image' => '/images/cheesecake.jpg',
                    'popular' => false
                ]
            ]
        ];

        return response()->json([
            'success' => true,
            'data' => $menu,
            'message' => 'Menu retrieved successfully'
        ]);
    }

    public function show($id): JsonResponse
    {
        // Simulate finding a menu item by ID
        $allItems = collect([]);
        
        // Mock data for demonstration
        $menu = $this->index()->getData()->data;
        
        foreach ($menu as $category) {
            $allItems = $allItems->merge(collect($category));
        }
        
        $item = $allItems->firstWhere('id', (int)$id);
        
        if (!$item) {
            return response()->json([
                'success' => false,
                'message' => 'Menu item not found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $item,
            'message' => 'Menu item retrieved successfully'
        ]);
    }
}
