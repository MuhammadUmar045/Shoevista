<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class ProductController extends Controller
{
    public function getProducts(): JsonResponse
    {
        return response()->json(Product::query()->latest()->get());
    }

    public function getProduct(int $id): JsonResponse
    {
        return response()->json(Product::query()->findOrFail($id));
    }

    public function addProduct(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'img' => ['required', 'string'],
            'brand' => ['required', 'string'],
            'title' => ['required', 'string'],
            'rating' => ['required', 'numeric'],
            'reviews' => ['required', 'integer'],
            'sellPrice' => ['required', 'numeric'],
            'orders' => ['required', 'string'],
            'mrp' => ['required', 'string'],
            'discount' => ['required', 'integer'],
            'category' => ['required', 'string'],
        ]);

        $product = Product::create($validated);

        return response()->json($product, 201);
    }

    public function getByCategory(string $category): JsonResponse
    {
        return response()->json(Product::query()->where('category', $category)->get());
    }

    public function getTopRated(): JsonResponse
    {
        return response()->json(Product::query()->orderByDesc('rating')->limit(10)->get());
    }

    public function getBestSellers(): JsonResponse
    {
        return response()->json(Product::query()->orderByDesc('orders')->limit(10)->get());
    }

    public function searchProducts(Request $request): JsonResponse
    {
        $term = (string) $request->query('q', '');

        return response()->json(
            Product::query()
                ->where('title', 'like', '%' . $term . '%')
                ->orWhere('brand', 'like', '%' . $term . '%')
                ->get()
        );
    }

    public function filterProducts(Request $request): JsonResponse
    {
        $query = Product::query();

        if ($request->filled('category')) {
            $query->where('category', $request->string('category'));
        }

        if ($request->filled('minPrice')) {
            $query->where('sellPrice', '>=', $request->integer('minPrice'));
        }

        if ($request->filled('maxPrice')) {
            $query->where('sellPrice', '<=', $request->integer('maxPrice'));
        }

        return response()->json($query->get());
    }

    public function listOfProducts(string $list): JsonResponse
    {
        return response()->json([
            'list' => $list,
            'products' => Product::query()->where('category', $list)->get(),
        ]);
    }
}
