<?php

namespace Database\Seeders;

use App\Models\Employee;
use Illuminate\Database\Seeder;

class EmployeeSeeder extends Seeder
{
    private array $departments = [
        'HR',
        'Engineering',
        'Finance',
        'Marketing',
        'Operations',
    ];

    public function run(): void
    {
        // Clear existing records before seeding
        Employee::truncate();

        for ($i = 0; $i < 50; $i++) {
            Employee::create([
                'name'       => fake()->name(),
                'email'      => fake()->unique()->safeEmail(),
                'department' => $this->departments[array_rand($this->departments)],
            ]);
        }
    }
}
