<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCategories;
use App\Http\Requests\UpdateCategories;
use App\Models\Categories;
use Illuminate\Http\Request;

class CategoriesController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $categories =  Categories::with('products')->get();
        return response()->json([
            'message' =>  'Lấy dữ liệu thành công',
            'data' => $categories
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create() {}

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreCategories $request)
    {
        $categories = Categories::create($request->validated());
        return response([
            'message' => 'Thêm dữ liệu thành công',
            'data' => $categories
        ], 200);
    }

    /**
     * Display the specified resource.
     */
    public function show(Categories $categories)
    {
        return $categories->load('products');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Categories $categories) {}

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateCategories $request, Categories $categories)
    {
        $categories->update($request->validated());
        return response()->json($categories);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Categories $categories)
    {
        $categories->delete();
    }
}
