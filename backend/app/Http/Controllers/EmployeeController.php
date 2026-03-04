<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class EmployeeController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $search  = $request->query('search', '');
        $page    = (int) $request->query('page', 1);
        $perPage = (int) $request->query('per_page', 10);

        $query = Employee::query();

        if (!empty($search)) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('department', 'like', "%{$search}%");
            });
        }

        $total       = $query->count();
        $totalPages  = (int) ceil($total / $perPage);
        $employees   = $query->orderBy('name')
                             ->offset(($page - 1) * $perPage)
                             ->limit($perPage)
                             ->get();

        return response()->json([
            'data'       => $employees,
            'pagination' => [
                'page'        => $page,
                'per_page'    => $perPage,
                'total'       => $total,
                'total_pages' => $totalPages,
            ],
        ]);
    }
}
