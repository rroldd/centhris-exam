export interface Employee {
  id: number
  name: string
  email: string
  department: string
  created_at: string
  updated_at: string
}

export interface Pagination {
  page: number
  per_page: number
  total: number
  total_pages: number
}

export interface EmployeeResponse {
  data: Employee[]
  pagination: Pagination
}
