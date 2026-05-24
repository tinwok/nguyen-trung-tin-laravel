<?php

namespace Database\Factories;

use App\Models\Categories;
use App\Models\Products;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Database\Eloquent\Factories\HasFactory;

/**
 * @extends Factory<Products>
 */
class ProductsFactory extends Factory
{
    use HasFactory;
    public function definition(): array
    {
        return [
            'name' => $this->faker->randomElement([
                'Iphone 11',
                'Iphone 11 Pro',
                'Iphone 12',
                'Iphone 13',
                'Iphone 14',
                'Iphone 15',
                'Iphone 16',
                'Iphone 17',
                'Xiaomi 13',
                'Huawei Pro',
                'Honor 2'
            ]),

            'price' => $this->faker->randomFloat(0, 1000, 100000000),
            'stock' => $this->faker->numberBetween(0, 100),
            'description' => $this->faker->sentence(),
            'category_id' => Categories::inRandomOrder()->first()?->id,
        ];
    }
}
