<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class OrderItemController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        if ($request->has('order_id')) {
            return response()->json(\App\Models\OrderItem::where('order_id', $request->order_id)->get());
        }
        return response()->json(\App\Models\OrderItem::all());
    }

    /**
     * Display the specified resource.
     */
    public function show(\App\Models\OrderItem $orderItem)
    {
        return response()->json($orderItem->load('product'));
    }
}
