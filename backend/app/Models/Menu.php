<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Menu extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'description',
        'price',
        'category',
        'image',
        'is_popular',
        'is_available',
        'ingredients',
        'allergens'
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'is_popular' => 'boolean',
        'is_available' => 'boolean',
        'ingredients' => 'array',
        'allergens' => 'array'
    ];

    /**
     * Get orders for this menu item
     */
    public function orders()
    {
        return $this->hasMany(OrderItem::class);
    }

    /**
     * Scope to get available items
     */
    public function scopeAvailable($query)
    {
        return $query->where('is_available', true);
    }

    /**
     * Scope to get by category
     */
    public function scopeByCategory($query, $category)
    {
        return $query->where('category', $category);
    }

    /**
     * Scope to get popular items
     */
    public function scopePopular($query)
    {
        return $query->where('is_popular', true);
    }
}
