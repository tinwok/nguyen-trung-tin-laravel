<?php

use App\Http\Controllers\CategoriesController;
use App\Http\Controllers\ProductsController;
use Illuminate\Support\Facades\Route;

Route::apiResource('categories', CategoriesController::class);
Route::apiResource('products', ProductsController::class);
