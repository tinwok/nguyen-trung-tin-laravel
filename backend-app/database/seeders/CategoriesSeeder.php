<?php

namespace Database\Seeders;

use App\Models\Categories;
use App\Models\Products;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CategoriesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $names = [
            'Samsung',
            'Iphone',
            'Xiaomi',
            'Huawei',
            'Honor'
        ];
        foreach ($names as $name) {
            Categories::create([
                'name' => $name
            ]);
        }
    }
}
