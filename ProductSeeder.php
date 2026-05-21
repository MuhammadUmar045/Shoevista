<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Product;

class ProductSeeder extends Seeder
{
    /**
     * Seed 2 products into the database.
     */
    public function run(): void
    {
        Product::create([
            'img'       => '/shoe.svg',
            'brand'     => 'Adidas',
            'title'     => 'Adidas Ultraboost 23 Running Shoes',
            'rating'    => 4.7,
            'reviews'   => 1240,
            'sellPrice' => 8999.00,
            'orders'    => '5200',
            'mrp'       => '14999',
            'discount'  => 40,
            'category'  => 'men',
        ]);

        Product::create([
            'img'       => '/shoe.svg',
            'brand'     => 'Puma',
            'title'     => 'Puma Softride Premier Slip-On Sneakers',
            'rating'    => 4.4,
            'reviews'   => 870,
            'sellPrice' => 3499.00,
            'orders'    => '3100',
            'mrp'       => '5999',
            'discount'  => 42,
            'category'  => 'women',
        ]);
    }
}
