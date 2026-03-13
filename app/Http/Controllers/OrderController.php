<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class OrderController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $user = $request->user();

        if ($user->isAdmin()) {
            return response()->json(\App\Models\Order::with(['user', 'orderItems.product', 'payment'])->get());
        }

        return response()->json($user->orders()->with(['orderItems.product', 'payment'])->get());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
            'shipping_address' => 'required|string',
            'phone' => 'nullable|string',
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
        ]);

        $order = \Illuminate\Support\Facades\DB::transaction(function () use ($validated) {
            $total = 0;
            $itemsData = [];

            foreach ($validated['items'] as $item) {
                $product = \App\Models\Product::find($item['product_id']);
                
                // Check stock availability
                if ($product->stock < $item['quantity']) {
                    throw new \Exception("Product {$product->name} does not have enough stock.");
                }

                // Deduct stock
                $product->decrement('stock', $item['quantity']);
                
                $lineTotal = $product->price * $item['quantity'];
                $total += $lineTotal;

                $itemsData[] = [
                    'product_id' => $product->id,
                    'quantity' => $item['quantity'],
                    'unit_price' => $product->price,
                    'line_total' => $lineTotal,
                ];
            }

            $order = \App\Models\Order::create([
                'user_id' => $validated['user_id'],
                'shipping_address' => $validated['shipping_address'],
                'phone' => $validated['phone'] ?? null,
                'total' => $total,
                'status' => 'pending'
            ]);

            foreach ($itemsData as $data) {
                $order->orderItems()->create($data);
            }

            return $order;
        });

        return response()->json($order->load('orderItems'), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(\App\Models\Order $order)
    {
        // Check authorization here
        return response()->json($order->load(['user', 'orderItems.product', 'payment']));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, \App\Models\Order $order)
    {
        $validated = $request->validate([
            'status' => 'required|string|in:pending,paid,shipped,delivered,cancelled',
            'shipping_address' => 'sometimes|string',
            'phone' => 'nullable|string',
        ]);

        $order->update($validated);

        return response()->json($order);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(\App\Models\Order $order)
    {
        $order->delete();

        return response()->json(null, 204);
    }
}
