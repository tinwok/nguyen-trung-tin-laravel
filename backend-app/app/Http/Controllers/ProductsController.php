<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProductRequest;
use App\Models\Products;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProductsController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $products = Products::with('categories')->get();
        return response()->json([
            'message' => 'Lấy dữ liệu thành công',
            'data' =>  $products
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(ProductRequest $request)
    {
        $products = Products::create($request->validated());
        if ($request->hasFile('image')) {
            $extention = $request->file('image')->extension();
            $filename = 'image' . $products->id . '.'  . $extention; // filename = image${id}.jpeg example
            $request->file('image')->storeAs('products', $filename, 'public');
            $products->update(['image' => $filename]); // lưu đường dẫn trên db
        }
        return response()->json([
            'message' => 'Thêm dữ liệu thành công',
            'data' =>  $products
        ], 200);
    }

    /**
     * Display the specified resource.
     */
    public function show(Products $product)
    {
        return response()->json([
            'message' => 'Lấy chi tiết sản phẩm thành công',
            'data' => $product
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Products $product) {}

    /**
     * Update the specified resource in storage.
     */
    public function update(ProductRequest $request, Products $products)
    {
        $products->update($request->validated());
        if ($request->hasFile('image')) {
            if ($products->image && Storage::disk('public')->exists('products/' . $products->image)) {
                Storage::disk('public')->delete('products/' . $products->image);
                // kiểm tra trong file có file đó rồi thì xoá trước khi update
            }
            $extention = $request->file('image')->extension();
            $filename = 'image' . $products->id . '.' . $extention;
            $request->file('image')->storeAs('proproducts', $filename, 'public');
            $products->update(['image' => $filename]); // lưu đường dẫn trên db
        }

        return response()->json([
            'message' => 'Thêm dữ liệu thành công',
            'data' =>  $products
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Products $product)
    {
        Products::destroy($product);
    }
}
