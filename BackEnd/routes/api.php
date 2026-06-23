<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\ProductController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\OrderController;

Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/detail/{id}', [ProductController::class, 'show']);
Route::post('/products', [ProductController::class, 'store']);
Route::post('/products/{id}', [ProductController::class, 'update']);
Route::delete('/products/{id}', [ProductController::class, 'destroy']);
Route::post('/user/login', [UserController::class, 'login']);
Route::post('/user/register', [UserController::class, 'register']);

// Orders (place order, list, admin)
Route::post('/orders', [OrderController::class, 'placeOrder']);
Route::get('/orders/user/{userId}', [OrderController::class, 'getUserOrders']);
Route::get('/orders', [OrderController::class, 'getAllOrders']);
Route::patch('/orders/{orderId}/status', [OrderController::class, 'updateOrderStatus']);
