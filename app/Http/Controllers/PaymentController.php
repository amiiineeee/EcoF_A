<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PaymentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(\App\Models\Payment::all());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'order_id' => 'required|exists:orders,id',
            'method' => 'required|string',
            'amount' => 'required|numeric',
            'status' => 'required|string',
            'transaction_ref' => 'nullable|string',
        ]);

        $payment = \App\Models\Payment::create($validated);

        // Update order status if paid
        if ($validated['status'] === 'success' || $validated['status'] === 'paid') {
            $order = \App\Models\Order::find($validated['order_id']);
            $order->update(['status' => 'paid']);
        }

        return response()->json($payment, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(\App\Models\Payment $payment)
    {
        return response()->json($payment);
    }
}
