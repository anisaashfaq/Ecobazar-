<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use Illuminate\Support\Facades\DB;

class UserController extends Controller
{
    public function login(Request $request)
    {
        $email = $request->input('email');
        $pass = $request->input('pass');

        try {
            $result = DB::select("SELECT * FROM users WHERE email=?", [$email]);
            if (empty($result)) {
                return response()->json([
                    'status' => false,
                    'message' => 'User is not registered!!'
                ]);
            }

            $user = $result[0];

            if ($user->password != $pass) {
                return response()->json([
                    'status' => false,
                    'message' => 'Invalid Password!!'
                ]);
            }

            return response()->json([
                'status' => true,
                'message' => 'Login Successful!!',
                'user' => $user
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Unable to Login!!'
            ]);
        }
    }

    public function register(Request $request)
    {
        $firstname = $request->input('firstname');
        $lastname = $request->input('lastname');
        $address = $request->input('address');
        $postalcode = $request->input('postalcode');
        $phonenumber = $request->input('phonenumber');
        $email = $request->input('email');
        $password = $request->input('password');

        try {
            $result = DB::select("SELECT * FROM users WHERE email=?", [$email]);
            if (!empty($result)) {
                return response()->json([
                    'status' => 'false',
                    'message' => 'User already registered with this email'
                ]);
            }

            $inserted = DB::insert(
                "INSERT INTO users (firstname, lastname, address, postalcode, phonenumber, email, password, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())",
                [$firstname, $lastname, $address, $postalcode, $phonenumber, $email, $password]
            );

            if (!$inserted) {
                return response()->json([
                    'status' => 'false',
                    'message' => 'Fail to register2'
                ]);
            }

            $userMeta = [
                'affectedRows' => 1,
                'insertId' => DB::getPdo()->lastInsertId()
            ];

            return response()->json([
                'status' => 'true',
                'message' => 'User registered successfully',
                'user' => $userMeta
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'status' => 'false',
                'message' => 'Fail to register1'
            ]);
        }
    }
}
