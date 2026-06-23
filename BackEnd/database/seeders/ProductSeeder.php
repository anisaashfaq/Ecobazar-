<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('products')->insert([
            [
                'name' => 'Green Apple',
                'sku' => 'APP-01',
                'price' => '14.99',
                'description' => 'Fresh and organic juicy green apples, sweet and tart.',
                'stock' => 100,
                'image' => '/uploads/Products/apple.png',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Chinese Cabbage',
                'sku' => 'CAB-02',
                'price' => '2.99',
                'description' => 'Fresh green cabbage leaf vegetable, rich in nutrients.',
                'stock' => 150,
                'image' => '/uploads/Products/cabbage.png',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Green Capsicum',
                'sku' => 'CAP-03',
                'price' => '4.50',
                'description' => 'Crisp and healthy organic green bell peppers.',
                'stock' => 80,
                'image' => '/uploads/Products/capsicum.png',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Fresh Cauliflower',
                'sku' => 'CAU-04',
                'price' => '3.75',
                'description' => 'Freshly harvested organic white cauliflower heads.',
                'stock' => 95,
                'image' => '/uploads/Products/cauliflower.png',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Red Chilli',
                'sku' => 'CHI-05',
                'price' => '1.99',
                'description' => 'Spicy and hot organic red chillies to spice up your meals.',
                'stock' => 200,
                'image' => '/uploads/Products/chilli.png',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Sweet Corn',
                'sku' => 'CRN-06',
                'price' => '1.25',
                'description' => 'Sweet and golden organic corn on the cob.',
                'stock' => 300,
                'image' => '/uploads/Products/corn.png',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Eggplant',
                'sku' => 'EGP-07',
                'price' => '3.20',
                'description' => 'Glossy purple organic fresh eggplants, perfect for roasting.',
                'stock' => 120,
                'image' => '/uploads/Products/eggplant.png',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Green Lettuce',
                'sku' => 'LET-08',
                'price' => '2.50',
                'description' => 'Crispy green organic lettuce leaves, ideal for fresh salads.',
                'stock' => 140,
                'image' => '/uploads/Products/lettuce.png',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Fresh Orange',
                'sku' => 'ORG-09',
                'price' => '5.99',
                'description' => 'Sweet and juicy vitamin C rich organic oranges.',
                'stock' => 160,
                'image' => '/uploads/Products/orange.png',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Organic Potato',
                'sku' => 'POT-10',
                'price' => '1.80',
                'description' => 'Fresh and starchy organic brown potatoes, highly versatile.',
                'stock' => 500,
                'image' => '/uploads/Products/potato.png',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
