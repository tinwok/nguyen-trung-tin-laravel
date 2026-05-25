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
    public function index(Request $request)
    {
        $query = Products::with('categories');

        if ($request->sort_by && $request->sort_order) {
            $query->orderBy(
                $request->sort_by,
                $request->sort_order
            );
        }

        $products = $query->get();

        return response()->json([
            'message' => 'Lấy dữ liệu thành công',
            'data' => $products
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
    public function update(ProductRequest $request, Products $product)
    {
        $product->update($request->validated());

        if ($request->hasFile('image')) {

            if (
                $product->image &&
                Storage::disk('public')->exists('products/' . $product->image)
            ) {
                Storage::disk('public')->delete('products/' . $product->image);
            }

            $extension = $request->file('image')->extension();

            $filename = 'image' . $product->id . '.' . $extension;

            $request->file('image')->storeAs(
                'products',
                $filename,
                'public'
            );

            $product->update([
                'image' => $filename
            ]);
        }

        return response()->json([
            'message' => 'Cập nhật thành công',
            'data' => $product->fresh(),

        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $product = Products::findOrFail($id);

        $product->delete();

        return response()->json([
            'message' => 'Deleted'
        ]);
    }
}
