<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class OrderController extends Controller
{
    // POST /api/orders
    public function placeOrder(Request $request)
    {
        // Log incoming request for debugging
        Log::info('PlaceOrder request', $request->all());

        $userId = $request->input('userId');
        $items = $request->input('items');
        $total = $request->input('total');

        if (!$userId || empty($items)) {
            return response()->json(['status' => false, 'message' => 'Invalid order data.']);
        }

        try {
            DB::beginTransaction();

            // Validate stock for each item and compute server-side total.
            $orderItems = [];
            $serverTotal = 0;
            $updatedStocks = [];

            foreach ($items as $it) {
                $productId = $it['id'] ?? null;
                $qty = intval($it['quantity'] ?? 1);
                if (!$productId || $qty <= 0) {
                    DB::rollBack();
                    return response()->json(['status' => false, 'message' => 'Invalid product data in order.']);
                }

                // Lock the product row for update to avoid race conditions
                $productRows = DB::select('SELECT id, price, stock FROM products WHERE id = ? FOR UPDATE', [$productId]);
                if (empty($productRows)) {
                    DB::rollBack();
                    return response()->json(['status' => false, 'message' => "Product with id $productId not found."]);
                }
                $product = $productRows[0];
                $available = intval($product->stock);

                if ($available < $qty) {
                    DB::rollBack();
                    return response()->json(['status' => false, 'message' => "Insufficient stock for product id $productId.", 'available' => $available]);
                }

                $price = floatval($product->price);
                $lineTotal = $price * $qty;
                $serverTotal += $lineTotal;

                $orderItems[] = [
                    'product_id' => $productId,
                    'product_name' => $it['name'] ?? '',
                    'price' => $price,
                    'quantity' => $qty
                ];

                // Prepare updated stock (will apply after inserting order)
                $updatedStocks[$productId] = $available - $qty;
            }

            // Insert order with server-computed total (don't trust client total)
            DB::insert('INSERT INTO orders (user_id, total, status, created_at, updated_at) VALUES (?, ?, ?, NOW(), NOW())', [$userId, $serverTotal, 'Pending']);
            $orderId = DB::getPdo()->lastInsertId();

            // Insert order items and decrement stock
            foreach ($orderItems as $it) {
                DB::insert('INSERT INTO order_items (order_id, product_id, product_name, price, quantity, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)', [$orderId, $it['product_id'], $it['product_name'], $it['price'], $it['quantity'], date('Y-m-d H:i:s'), date('Y-m-d H:i:s')]);
                // decrement stock
                DB::update('UPDATE products SET stock = stock - ? WHERE id = ?', [$it['quantity'], $it['product_id']]);
            }

            DB::commit();

            return response()->json(['status' => true, 'message' => 'Order placed successfully!', 'orderId' => $orderId, 'total' => $serverTotal, 'updatedStocks' => $updatedStocks]);

        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('PlaceOrder error', ['error' => $e->getMessage()]);
            return response()->json(['status' => false, 'message' => 'Failed to place order: ' . $e->getMessage()]);
        }
    }

    // GET /api/orders/user/{userId}
    public function getUserOrders($userId)
    {
        try {
            $rows = DB::select(
                "SELECT o.id as order_id, o.total, o.status, o.created_at, oi.product_id, oi.product_name, oi.price, oi.quantity
                 FROM orders o LEFT JOIN order_items oi ON o.id = oi.order_id WHERE o.user_id = ? ORDER BY o.created_at DESC",
                [$userId]
            );

            $ordersMap = [];
            foreach ($rows as $row) {
                if (!isset($ordersMap[$row->order_id])) {
                    $ordersMap[$row->order_id] = [
                        'id' => $row->order_id,
                        'total' => $row->total,
                        'status' => $row->status,
                        'created_at' => $row->created_at,
                        'items' => []
                    ];
                }
                if ($row->product_id) {
                    $ordersMap[$row->order_id]['items'][] = [
                        'product_id' => $row->product_id,
                        'product_name' => $row->product_name,
                        'price' => $row->price,
                        'quantity' => $row->quantity,
                    ];
                }
            }

            return response()->json(['status' => true, 'orders' => array_values($ordersMap)]);

        } catch (\Exception $e) {
            return response()->json(['status' => false, 'message' => 'Failed to fetch orders: ' . $e->getMessage()]);
        }
    }

    // GET /api/orders
    public function getAllOrders()
    {
        try {
            $rows = DB::select(
                "SELECT o.id as order_id, o.user_id, u.firstname, u.lastname, u.email, o.total, o.status, o.created_at,
                 oi.product_id, oi.product_name, oi.price, oi.quantity
                 FROM orders o
                 LEFT JOIN order_items oi ON o.id = oi.order_id
                 LEFT JOIN users u ON o.user_id = u.id
                 ORDER BY o.created_at DESC"
            );

            $ordersMap = [];
            foreach ($rows as $row) {
                if (!isset($ordersMap[$row->order_id])) {
                    $ordersMap[$row->order_id] = [
                        'id' => $row->order_id,
                        'user_id' => $row->user_id,
                        'user_name' => trim(($row->firstname ?? '') . ' ' . ($row->lastname ?? '')),
                        'user_email' => $row->email,
                        'total' => $row->total,
                        'status' => $row->status,
                        'created_at' => $row->created_at,
                        'items' => []
                    ];
                }
                if ($row->product_id) {
                    $ordersMap[$row->order_id]['items'][] = [
                        'product_id' => $row->product_id,
                        'product_name' => $row->product_name,
                        'price' => $row->price,
                        'quantity' => $row->quantity,
                    ];
                }
            }

            return response()->json(['status' => true, 'orders' => array_values($ordersMap)]);
        } catch (\Exception $e) {
            return response()->json(['status' => false, 'message' => 'Failed to fetch orders: ' . $e->getMessage()]);
        }
    }

    // PATCH /api/orders/{orderId}/status
    public function updateOrderStatus(Request $request, $orderId)
    {
        $status = $request->input('status');
        $valid = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
        if (!in_array($status, $valid)) {
            return response()->json(['status' => false, 'message' => 'Invalid status value.']);
        }
        try {
            DB::update("UPDATE orders SET status = ? WHERE id = ?", [$status, $orderId]);
            return response()->json(['status' => true, 'message' => "Order status updated to $status."]);
        } catch (\Exception $e) {
            return response()->json(['status' => false, 'message' => 'Failed to update status: ' . $e->getMessage()]);
        }
    }
}
