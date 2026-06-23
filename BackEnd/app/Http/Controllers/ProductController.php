<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use Illuminate\Support\Facades\DB;

class ProductController extends Controller
{
    public function index()
    {
        try {
            $products = DB::select("SELECT * FROM products");
            return response()->json([
                'status' => true,
                'message' => 'Products Data!!',
                'products' => $products
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Unable to fetch data!!'
            ]);
        }
    }

    public function show($id)
    {
        try {
            $result = DB::select("SELECT * FROM products WHERE id=?", [$id]);
            if (empty($result)) {
                return response()->json([
                    'status' => false,
                    'message' => 'Unable to fetch Products Details!!'
                ]);
            }
            return response()->json([
                'status' => true,
                'message' => 'Products Details!!',
                'product' => $result[0]
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Unable to fetch Products Details!!'
            ]);
        }
    }

    public function store(Request $request)
    {
        try {
            $imagePath = '/uploads/Products/apple.png'; // fallback placeholder
            if ($request->hasFile('image')) {
                $file = $request->file('image');
                $filename = time() . '_' . $file->getClientOriginalName();
                $file->move(public_path('uploads/Products'), $filename);
                $imagePath = '/uploads/Products/' . $filename;
            } elseif ($request->input('image_url')) {
                $imagePath = $request->input('image_url');
            } elseif ($request->input('image')) {
                $imagePath = $request->input('image');
            }

            DB::insert(
                "INSERT INTO products (name, sku, price, description, stock, image, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, NOW(), NOW())",
                [
                    $request->input('name'),
                    $request->input('sku'),
                    $request->input('price'),
                    $request->input('description'),
                    $request->input('stock', 0),
                    $imagePath
                ]
            );

            $id = DB::getPdo()->lastInsertId();
            $product = DB::select("SELECT * FROM products WHERE id=?", [$id])[0];

            return response()->json([
                'status' => true,
                'message' => 'Product added successfully!!',
                'product' => $product
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Failed to add product: ' . $e->getMessage()
            ]);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $productArray = DB::select("SELECT * FROM products WHERE id=?", [$id]);
            if (empty($productArray)) {
                return response()->json([
                    'status' => false,
                    'message' => 'Product not found!'
                ], 404);
            }
            $product = $productArray[0];

            $imagePath = $product->image;
            if ($request->hasFile('image')) {
                $file = $request->file('image');
                $filename = time() . '_' . $file->getClientOriginalName();
                $file->move(public_path('uploads/Products'), $filename);
                $imagePath = '/uploads/Products/' . $filename;
            } elseif ($request->input('image_url')) {
                $imagePath = $request->input('image_url');
            } elseif ($request->input('image')) {
                $imagePath = $request->input('image');
            }

            DB::update(
                "UPDATE products SET name=?, sku=?, price=?, description=?, stock=?, image=?, updated_at=NOW() WHERE id=?",
                [
                    $request->input('name', $product->name),
                    $request->input('sku', $product->sku),
                    $request->input('price', $product->price),
                    $request->input('description', $product->description),
                    $request->input('stock', $product->stock),
                    $imagePath,
                    $id
                ]
            );

            $updatedProduct = DB::select("SELECT * FROM products WHERE id=?", [$id])[0];

            return response()->json([
                'status' => true,
                'message' => 'Product updated successfully!!',
                'product' => $updatedProduct
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Failed to update product: ' . $e->getMessage()
            ]);
        }
    }

    public function destroy($id)
    {
        try {
            $productArray = DB::select("SELECT * FROM products WHERE id=?", [$id]);
            if (empty($productArray)) {
                return response()->json([
                    'status' => false,
                    'message' => 'Product not found!'
                ], 404);
            }

            DB::delete("DELETE FROM products WHERE id=?", [$id]);

            return response()->json([
                'status' => true,
                'message' => 'Product deleted successfully!!'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Failed to delete product: ' . $e->getMessage()
            ]);
        }
    }
}
